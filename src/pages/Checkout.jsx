import { API_BASE_URL } from "../config";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    try {
      const userStr = localStorage.getItem("customer_user");
      const user = userStr ? JSON.parse(userStr) : null;
      return {
        firstName: user?.name ? user.name.split(" ")[0] : "",
        lastName:
          user?.name && user.name.split(" ").length > 1
            ? user.name.split(" ").slice(1).join(" ")
            : "",
        email: user?.email || "",
        address: user?.address || "",
        city: user?.city || "",
        zip: user?.zip || "",
        phone: user?.phone || "",
      };
    } catch {
      return {
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        city: "",
        zip: "",
        phone: "",
      };
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState(null);
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [invoiceUrl, setInvoiceUrl] = useState("");
  const [invoiceEmailSent, setInvoiceEmailSent] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState("ONLINE");

  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  // Calculate Totals
  const finalTotal = appliedCoupon
    ? cartTotal - appliedCoupon.discount_amount
    : cartTotal;

  useEffect(() => {
    const userStr = localStorage.getItem("customer_user");
    if (!userStr) {
      navigate("/login?redirect=/checkout");
    }
  }, [navigate]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 5000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    if (cart.length === 0 && !isSuccess) {
      navigate("/cart");
    }
  }, [cart, navigate, isSuccess]);

  if (cart.length === 0 && !isSuccess) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const referralCode = localStorage.getItem("doctor_referral");
    const userStr = localStorage.getItem("customer_user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userId = user ? user.id : null;

    const payload = {
      cart,
      shipping: formData,
      referral_code: referralCode,
      user_id: userId,
      total: cartTotal,
      coupon_code: appliedCoupon ? appliedCoupon.code : null,
      payment_method: paymentMethod,
    };

    try {
      const response = await fetch(API_BASE_URL + "api/checkout_react.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (data.status === "success") {
        if (paymentMethod === "ONLINE") {
          let paymentHandled = false;
          const cleanupCancelledOnlineOrder = async (message) => {
            if (paymentHandled) return;
            paymentHandled = true;
            try {
              await fetch(API_BASE_URL + "api/cancel_payment.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  order_id: data.order_id,
                  razorpay_order_id: data.razorpay_order_id,
                }),
              });
            } catch (cancelErr) {
              console.error("Cancel payment cleanup error:", cancelErr);
            }
            setError(message);
            setToastMsg(message);
          };

          const options = {
            key: data.razorpay_key_id || "rzp_live_UF9CeraPZxdAim",
            amount: finalTotal * 100,
            currency: "INR",
            name: "Biohacker's Fuel",
            description: "Precision Longevity Checkout",
            order_id: data.razorpay_order_id,
            handler: async function (response) {
              paymentHandled = true;
              console.log("Payment ID:", response.razorpay_payment_id);
              try {
                const verifyRes = await fetch(
                  API_BASE_URL + "api/verify_payment.php",
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      order_id: data.order_id,
                      razorpay_order_id:
                        response.razorpay_order_id || data.razorpay_order_id,
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_signature: response.razorpay_signature,
                    }),
                  }
                );
                const verifyData = await verifyRes.json();
                if (verifyData.status === "success") {
                  setInvoiceUrl(verifyData.invoice_url || data.invoice_url || "");
                  setInvoiceEmailSent(Boolean(verifyData.invoice_email_sent));
                  setPlacedOrderId(data.order_id);
                  setIsSuccess(true);
                  setPaymentTotal(finalTotal);
                  clearCart();
                  localStorage.removeItem("doctor_referral");
                } else {
                  const errMsg =
                    verifyData.message ||
                    "Payment verification failed. Please contact support.";
                  setError(errMsg);
                  setToastMsg(errMsg);
                }
              } catch (verifyErr) {
                console.error("Payment verify error:", verifyErr);
                const errMsg = "Unable to verify payment. Please contact support.";
                setError(errMsg);
                setToastMsg(errMsg);
              }
            },
            modal: {
              ondismiss: function () {
                cleanupCancelledOnlineOrder(
                  "Payment was cancelled. No order was placed."
                );
              },
            },
            prefill: {
              name: formData.firstName + " " + formData.lastName,
              email: formData.email,
              contact: formData.phone,
            },
            theme: { color: "#000000" },
            config: {
              display: {
                blocks: {
                  upi: {
                    name: "Pay via UPI",
                    instruments: [
                      {
                        method: "upi",
                      },
                    ],
                  },
                },
                sequence: ["block.upi", "block.other"],
                preferences: {
                  show_default_blocks: true,
                },
              },
            },
          };

          const rzp = new window.Razorpay(options);
          rzp.on("payment.failed", function (failRes) {
            const desc = failRes?.error?.description;
            cleanupCancelledOnlineOrder(
              desc
                ? `Payment failed: ${desc}. No order was placed.`
                : "Payment failed or cancelled. Please try again."
            );
          });
          rzp.open();
        } else {
          setPlacedOrderId(data.order_id);
          setInvoiceUrl(data.invoice_url || "");
          setInvoiceEmailSent(Boolean(data.invoice_email_sent));
          setIsSuccess(true);
          setPaymentTotal(finalTotal);
          clearCart();
          localStorage.removeItem("doctor_referral");
        }
      } else {
        setError(data.message || "Checkout failed");
      }
    } catch (err) {
      console.error(err);
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code.");
      return;
    }

    setApplyingCoupon(true);
    setCouponError("");
    setCouponSuccess("");

    const userStr = localStorage.getItem("customer_user");
    const user = userStr ? JSON.parse(userStr) : null;

    try {
      const res = await fetch(API_BASE_URL + "api/apply_coupon.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponCode,
          total_amount: cartTotal,
          user_id: user ? user.id : null,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setAppliedCoupon(data);
        setCouponSuccess(data.message);
        setCouponCode("");
      } else {
        setCouponError(data.message || "Invalid coupon.");
      }
    } catch {
      setCouponError("Failed to verify coupon.");
    } finally {
      setApplyingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess("");
    setCouponError("");
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center pt-24 pb-24 px-6">
        <div className="w-full max-w-2xl bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-stone-100 border border-stone-100 text-center space-y-8">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100 relative z-10 animate-bounce">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  className="w-10 h-10"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <div className="absolute top-0 left-0 w-20 h-20 bg-emerald-100 rounded-full animate-ping opacity-30"></div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111827]">
              Order Placed Successfully!
            </h1>
            <p className="text-[#64748B] text-sm leading-relaxed max-w-md mx-auto">
              Thank you for ordering with Biohacker&apos;s Fuel. Your items are being prepared for dispatch.
            </p>
          </div>

          <div className="bg-stone-50 rounded-3xl p-6 text-left border border-stone-100 space-y-4 font-sans text-xs">
            <div className="flex justify-between items-center border-b border-stone-200/60 pb-3">
              <span className="text-stone-400 font-bold uppercase tracking-wider">
                Order Reference
              </span>
              <span className="font-black text-[#1e2925] bg-white border border-stone-100 px-3 py-1.5 rounded-xl">
                #{10000 + (placedOrderId || 0)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Customer Name
                </span>
                <span className="font-bold text-[#1e2925]">
                  {formData.firstName} {formData.lastName}
                </span>
              </div>
              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Email Address
                </span>
                <span className="font-bold text-[#1e2925] truncate block">
                  {formData.email}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-stone-200/40 pt-3">
              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Payment Mode
                </span>
                <span className="font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg text-[10px] inline-block uppercase tracking-wider">
                  {paymentMethod === "ONLINE"
                    ? "Paid Online"
                    : "Cash on Delivery"}
                </span>
              </div>
              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Estimated Delivery
                </span>
                <span className="font-bold text-[#1e2925]">
                  3 - 5 Business Days
                </span>
              </div>
            </div>

            <div className="border-t border-stone-200/40 pt-3">
              <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">
                Shipping Address
              </span>
              <span className="font-medium text-[#1e2925] leading-relaxed">
                {formData.address}, {formData.city} - {formData.zip}
              </span>
            </div>

            <div className="border-t border-stone-200/60 pt-4 flex justify-between items-end">
              <span className="text-stone-400 font-bold uppercase tracking-wider text-xs">
                Total Amount
              </span>
              <span className="text-2xl font-black text-[#1e2925] leading-none">
                ₹{paymentTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="text-center text-[11px] text-stone-400 font-medium">
            {invoiceEmailSent
              ? `Order confirmation and invoice sent to ${formData.email}.`
              : `Your invoice for ${formData.email} is ready below.`}
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-2">
            {invoiceUrl && (
              <a
                href={invoiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#B89047] hover:bg-[#9C7838] text-white font-semibold uppercase tracking-wider text-xs py-4 px-7 rounded-full shadow-md transition-all cursor-pointer inline-flex items-center justify-center no-underline"
              >
                View / Download Invoice
              </a>
            )}
            <button
              onClick={() => navigate("/")}
              className="bg-[#1E50A2] hover:bg-[#163C7D] text-white font-semibold uppercase tracking-wider text-xs py-4 px-7 rounded-full shadow-md transition-all cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="bg-white hover:bg-[#F4F7FC] border border-[#DCE5F2] text-[#111827] font-semibold uppercase tracking-wider text-xs py-4 px-7 rounded-full transition-all cursor-pointer"
            >
              View Order History
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-12 pb-20 text-[#111827]">
      {toastMsg && (
        <div
          role="alert"
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-white border border-rose-200 shadow-xl shadow-rose-900/10 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <p className="text-xs font-semibold text-rose-700 leading-snug">
              {toastMsg}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToastMsg("")}
            aria-label="Dismiss notification"
            className="text-rose-400 hover:text-rose-700 text-sm font-bold px-1.5 cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 pb-8 border-b border-[#E5E1D8]">
          <div className="space-y-1.5">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px]">
              Secure Delivery &amp; Payment
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#111827]">
              Checkout
            </h1>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
            <span>01. Bag</span>
            <span className="text-[#1E50A2] border-b-2 border-[#1E50A2] pb-1">
              02. Checkout
            </span>
            <span>03. Confirmed</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Form */}
          <div className="w-full lg:w-[62%]">
            <div className="bg-white p-7 sm:p-10 rounded-3xl border border-[#DCE5F2] shadow-2xs">
              <h2 className="text-base font-bold uppercase tracking-[0.18em] text-[#111827] mb-7 pb-4 border-b border-[#EBF2FC]">
                Shipping Details
              </h2>

              {error && (
                <div className="mb-6 p-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-semibold">
                  {error}
                </div>
              )}

              <form
                id="checkout-form"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      First Name
                    </label>
                    <input
                      required
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Last Name
                    </label>
                    <input
                      required
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Street Address
                  </label>
                  <input
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      City
                    </label>
                    <input
                      required
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Postal Code
                    </label>
                    <input
                      required
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Phone Number
                  </label>
                  <input
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] p-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                  />
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[38%]">
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-[#DCE5F2] shadow-sm sticky top-32">
              <h2 className="text-base font-bold uppercase tracking-[0.18em] text-[#111827] mb-6 pb-4 border-b border-[#EBF2FC]">
                Your Order
              </h2>

              <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16  h-16 bg-gray-50 rounded-xl p-2 shrink-0 border border-gray-100">
                      <img
                        src={
                          item.image_url
                            ? item.image_url.startsWith("http")
                              ? item.image_url
                              : `${API_BASE_URL}admin/${item.image_url}`
                            : "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600"
                        }
                        alt={item.name}
                        className="w-full h-full  object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-black font-black uppercase truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                        Qty: {item.qty}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-black">
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm font-medium text-gray-600 mb-6 border-b border-gray-100 pb-6 border-t pt-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Coupon Section */}
                {!appliedCoupon ? (
                  <div className="pt-2 pb-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Discount Code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl outline-none focus:border-primary text-xs uppercase tracking-widest font-black"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        disabled={applyingCoupon || !couponCode.trim()}
                        className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50"
                      >
                        {applyingCoupon ? "..." : "Apply"}
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-red-500 text-[10px] font-bold mt-2">
                        {couponError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex justify-between items-center bg-green-50 p-3 rounded-xl">
                    <div>
                      <span className="text-green-600 font-black uppercase tracking-widest text-[10px]">
                        Coupon Applied
                      </span>
                      <p className="text-black font-bold text-xs uppercase">
                        {appliedCoupon.code}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-green-600">
                        -₹
                        {appliedCoupon.discount_amount.toLocaleString("en-IN")}
                      </span>
                      <button
                        onClick={removeCoupon}
                        className="text-red-400 hover:text-red-600"
                      >
                        <i className="fa-solid fa-times text-sm"></i>
                      </button>
                    </div>
                  </div>
                )}
                {couponSuccess && !appliedCoupon && (
                  <p className="text-green-500 text-[10px] font-bold mt-1">
                    {couponSuccess}
                  </p>
                )}

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold text-green-500 uppercase text-xs tracking-widest">
                    Free
                  </span>
                </div>
                {localStorage.getItem("doctor_referral") && (
                  <div className="flex justify-between">
                    <span>Referred By</span>
                    <span className="font-bold text-primary uppercase text-xs tracking-widest">
                      {localStorage.getItem("doctor_referral")}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-gray-800 font-black uppercase tracking-widest text-xs">
                  Total
                </span>
                <span className="text-3xl font-black text-black leading-none">
                  ₹{finalTotal.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Payment Method Selection */}
              <div className="flex gap-3 mb-6">
                <label
                  className={`relative flex-1 py-3 px-2 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 border-2 ${
                    paymentMethod === "ONLINE"
                      ? "border-black bg-stone-50 shadow-sm"
                      : "border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50 opacity-70"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="hidden"
                    checked={paymentMethod === "ONLINE"}
                    onChange={() => setPaymentMethod("ONLINE")}
                  />

                  {/* Small Selected Indicator Dot */}
                  {paymentMethod === "ONLINE" && (
                    <div className="absolute top-1.5 right-1.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-3 h-3 text-black"
                      >
                        <path
                          fillRule="evenodd"
                          d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Online Payment Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={paymentMethod === "ONLINE" ? "2.5" : "1.5"}
                    stroke="currentColor"
                    className={`w-4 h-4 ${paymentMethod === "ONLINE" ? "text-black" : "text-gray-400"}`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
                    />
                  </svg>

                  <span
                    className={`text-[9px] font-black uppercase tracking-widest ${paymentMethod === "ONLINE" ? "text-black" : "text-gray-400"}`}
                  >
                    Pay Online
                  </span>
                </label>

                <label
                  className={`relative flex-1 py-3 px-2 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 border-2 ${
                    paymentMethod === "COD"
                      ? "border-black bg-stone-50 shadow-sm"
                      : "border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50 opacity-70"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="hidden"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                  />

                  {/* Small Selected Indicator Dot */}
                  {paymentMethod === "COD" && (
                    <div className="absolute top-1.5 right-1.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-3 h-3 text-black"
                      >
                        <path
                          fillRule="evenodd"
                          d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}

                  {/* COD Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={paymentMethod === "COD" ? "2.5" : "1.5"}
                    stroke="currentColor"
                    className={`w-4 h-4 ${paymentMethod === "COD" ? "text-black" : "text-gray-400"}`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>

                  <span
                    className={`text-[9px] font-black uppercase tracking-widest ${paymentMethod === "COD" ? "text-black" : "text-gray-400"}`}
                  >
                    COD
                  </span>
                </label>
              </div>

              {error && (
                <div className="mb-4 p-3.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-semibold flex items-start justify-between gap-2">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={() => setError("")}
                    aria-label="Dismiss error"
                    className="text-rose-400 hover:text-rose-700 font-bold cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                </div>
              )}

                <button
                  type="submit"
                  form="checkout-form"
                  disabled={loading}
                  className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-md shadow-[#1E50A2]/20 cursor-pointer ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  {loading
                    ? "Processing..."
                    : `Place Order (${paymentMethod === "ONLINE" ? "Razorpay" : "COD"})`}
                </button>

              {/* Trust & Payment Badges */}
              <div className="mt-8 pt-6 border-t border-gray-100 text-center space-y-4">
                <div className="flex items-center justify-center gap-2 text-stone-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-4 h-4 text-emerald-600"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    100% Encrypted & Secure Checkout
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 items-center justify-center opacity-65 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                  <div className="bg-stone-50 border border-stone-100 rounded-xl p-2 flex flex-col items-center justify-center h-11">
                    <span className="text-[10px] font-black tracking-tighter text-stone-700 leading-none">
                      UPI
                    </span>
                    <span className="text-[7px] font-bold text-stone-400 mt-1 uppercase tracking-widest leading-none">
                      GPay / PhonePe
                    </span>
                  </div>
                  <div className="bg-stone-50 border border-stone-100 rounded-xl p-2 flex flex-col items-center justify-center h-11">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-4 h-4 text-stone-700"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
                      />
                    </svg>
                    <span className="text-[7px] font-bold text-stone-400 mt-1 uppercase tracking-widest leading-none">
                      Cards
                    </span>
                  </div>
                  <div className="bg-stone-50 border border-stone-100 rounded-xl p-2 flex flex-col items-center justify-center h-11">
                    <span className="text-[10px] font-black uppercase tracking-tight text-emerald-600 leading-none">
                      COD
                    </span>
                    <span className="text-[7px] font-bold text-stone-400 mt-1 uppercase tracking-widest leading-none">
                      Cash / Pay
                    </span>
                  </div>
                  <div className="bg-stone-50 border border-stone-100 rounded-xl p-2 flex flex-col items-center justify-center h-11">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-stone-700 leading-none">
                      BANK
                    </span>
                    <span className="text-[7px] font-bold text-stone-400 mt-1 uppercase tracking-widest leading-none">
                      Netbanking
                    </span>
                  </div>
                </div>

                <div className="text-[9px] text-stone-400 font-bold uppercase tracking-wider">
                  Guaranteed Safe Delivery • 3-5 Business Days
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
