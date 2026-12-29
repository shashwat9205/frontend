import { API_BASE_URL } from '../config';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trash2,
  Minus,
  Plus,
  Lock,
  Truck,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F6] text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md bg-white rounded-3xl border border-[#DCE5F2] p-12 shadow-2xs"
        >
          <div className="w-20 h-20 bg-[#EBF2FC] rounded-full flex items-center justify-center mx-auto mb-6 text-[#1E50A2]">
            <ShoppingBag size={34} strokeWidth={1.6} />
          </div>
          <h1 className="text-3xl font-semibold text-[#111827] mb-3 tracking-tight">
            Your Bag Is Empty
          </h1>
          <p className="text-[#64748B] mb-8 text-sm leading-relaxed">
            Your daily longevity stack hasn&apos;t been curated yet. Explore our doctor-led formulations to begin.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#1E50A2] hover:bg-[#163C7D] text-white px-8 py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm no-underline"
          >
            <span>Explore Formulations</span>
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-12 pb-24 text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Header + Step Progress */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 pb-8 border-b border-[#E5E1D8]">
          <div className="space-y-1.5">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px]">
              Your Selection
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#111827]">
              Shopping Bag
            </h1>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
            <span className="text-[#1E50A2] border-b-2 border-[#1E50A2] pb-1">
              01. Bag
            </span>
            <span>02. Checkout</span>
            <span>03. Confirmed</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Cart Items */}
          <div className="w-full lg:w-[64%] space-y-5">
            <AnimatePresence>
              {cart.map((item, index) => {
                const imageUrl = item.image_url
                  ? item.image_url.startsWith('http')
                    ? item.image_url
                    : `${API_BASE_URL}admin/${item.image_url}`
                  : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ delay: index * 0.05 }}
                    key={item.id}
                    className="bg-white rounded-3xl border border-[#DCE5F2] p-5 sm:p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-stretch group shadow-2xs"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      className="w-full sm:w-36 aspect-square bg-[#F2F6FB] rounded-2xl overflow-hidden shrink-0 block"
                    >
                      <img
                        src={imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    <div className="flex-1 w-full flex flex-col justify-between gap-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <p className="text-[#1E50A2] font-semibold uppercase tracking-[0.18em] text-[10px]">
                            {item.category || 'Longevity Formula'}
                          </p>
                          <Link
                            to={`/product/${item.slug}`}
                            className="no-underline text-[#111827] hover:text-[#1E50A2] transition-colors"
                          >
                            <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug max-w-md">
                              {item.name}
                            </h3>
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#F8FAFC] text-[#94A3B8] hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex items-center bg-[#F8FAFC] border border-[#DCE5F2] rounded-full p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.qty - 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#4B5563] hover:text-[#1E50A2] transition-colors cursor-pointer"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-9 text-center font-bold text-[#111827] text-xs">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.qty + 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#4B5563] hover:text-[#1E50A2] transition-colors cursor-pointer"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                            Subtotal
                          </p>
                          <p className="text-lg font-bold text-[#111827]">
                            ₹{(parseFloat(item.price) * item.qty).toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Summary Sidebar */}
          <div className="w-full lg:w-[36%] lg:sticky lg:top-32">
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-[#DCE5F2] shadow-sm space-y-6">
              <h2 className="text-base font-bold uppercase tracking-[0.18em] text-[#111827] pb-4 border-b border-[#EBF2FC]">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-[#525E70]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#111827]">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-[#525E70]">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-semibold">Complimentary</span>
                </div>
                <div className="pt-4 border-t border-[#EBF2FC] flex justify-between items-baseline">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Total Amount
                  </span>
                  <span className="text-3xl font-bold text-[#111827] tracking-tight">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const userStr = localStorage.getItem('customer_user');
                    if (!userStr) {
                      navigate('/login?redirect=/checkout');
                    } else {
                      navigate('/checkout');
                    }
                  }}
                  className="w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-md shadow-[#1E50A2]/20 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={15} />
                </button>
                <p className="text-center text-[11px] font-medium text-[#64748B] flex items-center justify-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#1E50A2]" />
                  <span>256-bit Encrypted Checkout</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 p-3.5 bg-[#F8FAFC] border border-[#EBF2FC] rounded-2xl">
                  <Truck className="w-4 h-4 text-[#1E50A2] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold text-[#111827]">
                      Fast Dispatch
                    </span>
                    <span className="block text-[10px] text-[#64748B] truncate">
                      3–5 Business Days
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3.5 bg-[#F8FAFC] border border-[#EBF2FC] rounded-2xl">
                  <ShieldCheck className="w-4 h-4 text-[#1E50A2] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold text-[#111827]">
                      Lab Verified
                    </span>
                    <span className="block text-[10px] text-[#64748B] truncate">
                      HPLC Purity Tested
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
