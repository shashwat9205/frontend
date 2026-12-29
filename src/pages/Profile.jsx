import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package, MapPin, LogOut, ArrowRight } from 'lucide-react';

const Profile = () => {
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem('customer_user');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState(() => ({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    zip: user?.zip || '',
  }));
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateMessage, setUpdateMessage] = useState({ type: '', text: '' });

  const fetchOrders = async (userId) => {
    try {
      const res = await fetch(`${API_BASE_URL}api/customer_orders.php?user_id=${userId}`);
      const data = await res.json();
      if (data.status === 'success') {
        setOrders(data.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    const userStr = localStorage.getItem('customer_user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    try {
      const parsedUser = JSON.parse(userStr);
      Promise.resolve().then(() => fetchOrders(parsedUser.id));
    } catch {
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setUpdateMessage({ type: '', text: '' });

    try {
      const response = await fetch(API_BASE_URL + 'api/customer_update.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, id: user.id }),
      });
      const data = await response.json();

      if (data.status === 'success') {
        setUser(data.data);
        localStorage.setItem('customer_user', JSON.stringify(data.data));
        setUpdateMessage({
          type: 'success',
          text: 'Shipping details updated successfully!',
        });
      } else {
        setUpdateMessage({
          type: 'error',
          text: data.message || 'Failed to update.',
        });
      }
    } catch {
      setUpdateMessage({ type: 'error', text: 'Connection failed.' });
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('customer_user');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-12 pb-24 px-4 sm:px-6 text-[#111827]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Clean Profile Header */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white p-7 sm:p-8 rounded-3xl shadow-2xs border border-[#DCE5F2] gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#EBF2FC] rounded-full border-2 border-[#C9DCF6] flex items-center justify-center shrink-0">
              <span className="text-2xl sm:text-3xl font-bold text-[#1E50A2]">
                {(user.name || 'U').charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1E50A2] block">
                Member Account
              </span>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827]">
                {user.name}
              </h1>
              <p className="text-[#64748B] text-xs sm:text-sm mt-0.5">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 bg-[#FFF1F2] text-rose-600 border border-rose-200 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-[26%]">
            <div className="bg-white rounded-3xl p-3 shadow-2xs border border-[#DCE5F2] flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`flex-1 lg:w-full text-left px-5 py-3.5 rounded-2xl font-semibold text-xs uppercase tracking-wider transition-all whitespace-nowrap inline-flex items-center gap-3 cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-[#1E50A2] text-white shadow-xs'
                    : 'text-[#4B5563] hover:bg-[#F4F7FC] hover:text-[#1E50A2]'
                }`}
              >
                <Package size={15} />
                <span>My Orders</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('address')}
                className={`flex-1 lg:w-full text-left px-5 py-3.5 rounded-2xl font-semibold text-xs uppercase tracking-wider transition-all whitespace-nowrap inline-flex items-center gap-3 cursor-pointer ${
                  activeTab === 'address'
                    ? 'bg-[#1E50A2] text-white shadow-xs'
                    : 'text-[#4B5563] hover:bg-[#F4F7FC] hover:text-[#1E50A2]'
                }`}
              >
                <MapPin size={15} />
                <span>Shipping Details</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-[74%]">
            <div className="bg-white p-7 sm:p-9 rounded-3xl shadow-2xs border border-[#DCE5F2] min-h-[420px]">
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-lg font-bold uppercase tracking-[0.18em] text-[#111827] mb-7 pb-4 border-b border-[#EBF2FC]">
                    Order History
                  </h2>

                  {loadingOrders ? (
                    <div className="animate-pulse space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-24 bg-[#F4F7FC] rounded-2xl" />
                      ))}
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-14 space-y-4">
                      <Package className="w-12 h-12 text-[#CBD5E1] mx-auto" />
                      <p className="text-[#64748B] text-sm">
                        You haven&apos;t placed any orders yet.
                      </p>
                      <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1E50A2] text-white font-semibold uppercase tracking-wider text-xs hover:bg-[#163C7D] transition-colors no-underline"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-[#DCE5F2] bg-[#FAF9F6]/50 rounded-2xl p-6"
                        >
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5 pb-5 border-b border-[#EBF2FC]">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E50A2]">
                                Order #{order.id}
                              </p>
                              <p className="text-xs text-[#64748B] mt-0.5">
                                {new Date(order.created_at).toLocaleDateString('en-IN', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                })}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                              <div className="text-right mr-1">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                                  Total
                                </p>
                                {parseFloat(order.discount_amount) > 0 ? (
                                  <div className="flex items-baseline gap-2">
                                    <span className="text-xs text-[#94A3B8] line-through">
                                      ₹{parseFloat(order.total_amount).toLocaleString('en-IN')}
                                    </span>
                                    <span className="text-sm font-bold text-[#111827]">
                                      ₹{parseFloat(order.final_amount).toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                ) : (
                                  <p className="text-sm font-bold text-[#111827]">
                                    ₹{parseFloat(order.total_amount).toLocaleString('en-IN')}
                                  </p>
                                )}
                              </div>
                              <span className="px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                                {order.status}
                              </span>
                              {order.invoice_url && (
                                <a
                                  href={order.invoice_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#1E50A2] text-white hover:bg-[#163C7D] transition-colors no-underline"
                                >
                                  Invoice
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="space-y-3.5">
                            {order.items &&
                              order.items.map((item, idx) => {
                                const imgUrl = item.image_url
                                  ? item.image_url.startsWith('http')
                                    ? item.image_url
                                    : `${API_BASE_URL}admin/${item.image_url}`
                                  : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';
                                return (
                                  <div key={idx} className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-white rounded-xl overflow-hidden border border-[#DCE5F2] shrink-0">
                                      <img
                                        src={imgUrl}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-semibold text-[#111827] truncate">
                                        {item.name}
                                      </p>
                                      <p className="text-[11px] text-[#64748B] mt-0.5">
                                        Qty: {item.quantity}
                                      </p>
                                    </div>
                                    <p className="text-sm font-semibold text-[#111827]">
                                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </p>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'address' && (
                <div>
                  <h2 className="text-lg font-bold uppercase tracking-[0.18em] text-[#111827] mb-1.5">
                    Shipping Details
                  </h2>
                  <p className="text-xs text-[#64748B] mb-7 pb-4 border-b border-[#EBF2FC]">
                    Save your details here to auto-fill at checkout.
                  </p>

                  {updateMessage.text && (
                    <div
                      className={`mb-6 p-3.5 rounded-xl text-xs font-semibold text-center ${
                        updateMessage.type === 'success'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {updateMessage.text}
                    </div>
                  )}

                  <form onSubmit={handleUpdate} className="space-y-5 max-w-2xl">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                        Full Name
                      </label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm text-[#111827]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                        Street Address
                      </label>
                      <input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm text-[#111827]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                          City
                        </label>
                        <input
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm text-[#111827]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                          Postal Code
                        </label>
                        <input
                          name="zip"
                          value={formData.zip}
                          onChange={handleChange}
                          className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm text-[#111827]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm text-[#111827]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={updateLoading}
                      className={`w-full sm:w-auto px-9 bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 cursor-pointer ${
                        updateLoading ? 'opacity-60 cursor-not-allowed' : ''
                      }`}
                    >
                      {updateLoading ? 'Saving...' : 'Save Details'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
