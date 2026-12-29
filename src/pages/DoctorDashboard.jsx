import { API_BASE_URL } from '../config';
import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Wallet,
  ShoppingBag,
  TrendingUp,
  Copy,
  CheckCircle2,
  Clock,
  LogOut,
  Camera,
  FileText,
  Landmark,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

const DoctorDashboard = () => {
  const [doctor, setDoctor] = useState(() => {
    try {
      const s = localStorage.getItem('doctor_user');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Profile Edit State
  const [editFormData, setEditFormData] = useState({
    name: '',
    specialty: '',
    degree: '',
    certifications: '',
    bio: '',
    age: '',
    achievements: '',
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editMessage, setEditMessage] = useState({ type: '', text: '' });
  const [photoUploading, setPhotoUploading] = useState(false);

  // Commission Payout Account State
  const [payoutData, setPayoutData] = useState({
    account_holder_name: '',
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    upi_id: '',
    pan_number: '',
  });
  const [payoutLoading, setPayoutLoading] = useState(false);
  const [payoutMessage, setPayoutMessage] = useState({ type: '', text: '' });

  // Product Recommendation State
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const fetchProducts = () => {
    fetch(API_BASE_URL + 'api/products.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') setAllProducts(data.data);
      })
      .catch(() => {});
  };

  const fetchDashboardData = async (docId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}api/doctor_dashboard.php?doctor_id=${docId}`
      );
      const data = await response.json();
      if (data.status === 'success') {
        const statsData = data.data.stats;
        setStats(statsData);
        setOrders(data.data.orders || []);

        setEditFormData({
          name: statsData.name || '',
          specialty: statsData.specialty || '',
          degree: statsData.degree || '',
          certifications: statsData.certifications || '',
          bio: statsData.bio || '',
          age: statsData.age || '',
          achievements: statsData.achievements || '',
        });

        setPayoutData({
          account_holder_name: statsData.account_holder_name || '',
          bank_name: statsData.bank_name || '',
          account_number: statsData.account_number || '',
          ifsc_code: statsData.ifsc_code || '',
          upi_id: statsData.upi_id || '',
          pan_number: statsData.pan_number || '',
        });

        if (statsData.recommended_products) {
          setSelectedProducts(
            statsData.recommended_products
              .split(',')
              .map((n) => Number(n.trim()))
              .filter((n) => n > 0)
          );
        } else {
          setSelectedProducts([]);
        }
      } else {
        setEditMessage({
          type: 'error',
          text: data.message || 'Failed to load dashboard details.',
        });
      }
      setLoading(false);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedData = localStorage.getItem('doctor_user');
    if (!storedData) {
      navigate('/doctor/login');
      return;
    }
    try {
      const parsed = JSON.parse(storedData);
      Promise.resolve().then(() => {
        fetchDashboardData(parsed.id);
        fetchProducts();
      });
    } catch {
      navigate('/doctor/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('doctor_user');
    navigate('/doctor/login');
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhotoUploading(true);
    setEditMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('image', file);
    formData.append('id', doctor.id);

    try {
      const response = await fetch(API_BASE_URL + 'api/doctor_upload_photo.php', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.status === 'success') {
        setDoctor(data.data);
        localStorage.setItem('doctor_user', JSON.stringify(data.data));
        setEditMessage({ type: 'success', text: 'Photo updated successfully!' });
        setTimeout(() => setEditMessage({ type: '', text: '' }), 3000);
      }
    } catch {
      setEditMessage({ type: 'error', text: 'Upload failed' });
    } finally {
      setPhotoUploading(false);
    }
  };

  const handleSavePayout = async (e) => {
    e.preventDefault();
    setPayoutLoading(true);
    setPayoutMessage({ type: '', text: '' });

    try {
      const res = await fetch(API_BASE_URL + 'api/doctor_update.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_payout',
          id: doctor.id,
          ...payoutData,
        }),
      });
      const data = await res.json();
      if (data.status === 'success') {
        setPayoutMessage({
          type: 'success',
          text: data.message || 'Payout details saved!',
        });
        setDoctor(data.data);
        setStats((prev) => (prev ? { ...prev, ...data.data } : data.data));
        localStorage.setItem('doctor_user', JSON.stringify(data.data));
        setTimeout(() => setPayoutMessage({ type: '', text: '' }), 3500);
      } else {
        setPayoutMessage({
          type: 'error',
          text: data.message || 'Unable to save payout details.',
        });
      }
    } catch {
      setPayoutMessage({
        type: 'error',
        text: 'Network error while saving payout details.',
      });
    } finally {
      setPayoutLoading(false);
    }
  };

  const copyToClipboard = () => {
    const link = `${window.location.origin}/dr/${stats?.referral_code || doctor?.referral_code}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const hasPayoutReady =
    Boolean(payoutData.upi_id?.trim()) ||
    Boolean(
      payoutData.account_holder_name?.trim() &&
        payoutData.account_number?.trim() &&
        payoutData.ifsc_code?.trim()
    );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F5F0]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-11 h-11 border-3 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64748B]">
            Loading Partner Portal
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Airy Practitioner Header */}
        <div className="bg-white rounded-3xl border border-[#DCE5F2] p-6 sm:p-8 lg:p-10 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div
              className="relative group cursor-pointer shrink-0"
              onClick={() => !photoUploading && fileInputRef.current.click()}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#EBF2FC] shadow-sm overflow-hidden bg-[#F4F7FC] flex items-center justify-center relative">
                {photoUploading ? (
                  <div className="w-full h-full flex items-center justify-center bg-[#1E50A2]/70 absolute inset-0 z-10 text-white text-xs font-semibold">
                    ...
                  </div>
                ) : doctor?.image_url ? (
                  <img
                    src={`${API_BASE_URL}admin/${doctor.image_url}`}
                    className="w-full h-full object-cover object-top"
                    alt={stats?.name || doctor?.name}
                  />
                ) : (
                  <span className="text-2xl font-bold text-[#1E50A2]">
                    {doctor?.name?.charAt(0)}
                  </span>
                )}
              </div>
              <div className="absolute inset-0 bg-[#111827]/45 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handlePhotoUpload}
              />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1E50A2]">
                Practitioner Partner Portal
              </div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                  {stats?.name || doctor?.name || 'Partner Doctor'}
                </h1>
                {Number(doctor?.is_verified) === 1 ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">
                    <Clock className="w-3 h-3" /> Pending Approval
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-[#64748B]">
                {stats?.specialty || doctor?.specialty || 'Longevity Specialist'}
                {stats?.degree ? ` · ${stats.degree}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
            {Number(doctor?.is_verified) === 1 && (
              <Link
                to={`/dr/${stats?.referral_code || doctor?.referral_code}`}
                className="px-5 py-3 rounded-full bg-white border border-[#DCE5F2] text-[#111827] hover:border-[#1E50A2] hover:text-[#1E50A2] text-xs font-semibold inline-flex items-center gap-1.5 no-underline transition-colors"
              >
                <span>Public Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={copyToClipboard}
              className={`px-6 py-3 rounded-full font-semibold text-xs inline-flex items-center gap-2 transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1E50A2] hover:bg-[#163C7D] text-white shadow-sm shadow-[#1E50A2]/15'
              }`}
            >
              {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Link Copied' : 'Copy Referral Link'}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="p-3 bg-[#F4F7FC] hover:bg-rose-50 text-[#64748B] hover:text-rose-600 rounded-full border border-[#DCE5F2] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {[
            {
              label: 'Approved Earnings',
              value: `₹${Number(stats?.approved_commissions || 0).toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`,
              icon: Wallet,
              color: 'text-emerald-600 bg-emerald-50',
            },
            {
              label: 'Pending Balance',
              value: `₹${Number(stats?.pending_commissions || 0).toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`,
              icon: Clock,
              color: 'text-amber-600 bg-amber-50',
            },
            {
              label: 'Total Referrals',
              value: stats?.total_orders || '0',
              icon: ShoppingBag,
              color: 'text-[#1E50A2] bg-[#EBF2FC]',
            },
            {
              label: 'Commission Rate',
              value: `${stats?.commission_rate || 0}%`,
              icon: TrendingUp,
              color: 'text-[#1E50A2] bg-[#EBF2FC]',
            },
          ].map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              key={item.label}
              className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DCE5F2] shadow-2xs flex flex-col justify-between gap-4"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B] mb-1">
                  {item.label}
                </p>
                <p className="text-xl sm:text-2xl font-bold text-[#111827] truncate">
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT 7 Cols: Recent Referrals + Commission Payout Bank/UPI Account */}
          <div className="lg:col-span-7 space-y-8">
            {/* Recent Referrals */}
            <div className="bg-white rounded-3xl border border-[#DCE5F2] shadow-2xs overflow-hidden">
              <div className="px-6 py-5 border-b border-[#EBF2FC] flex justify-between items-center">
                <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#111827] flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#1E50A2]" />
                  <span>Recent Referrals</span>
                </h2>
                <span className="text-xs font-medium text-[#64748B]">
                  {orders.length} records
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[500px] sm:min-w-0">
                  <thead className="bg-[#F8FAFC] border-b border-[#EBF2FC]">
                    <tr>
                      <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Order
                      </th>
                      <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Products
                      </th>
                      <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Status
                      </th>
                      <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B] text-right">
                        Commission
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <tr key={order.id} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-xs font-bold text-[#111827]">#{order.id}</p>
                            <p className="text-[11px] text-[#94A3B8]">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-xs text-[#4B5563] truncate max-w-[210px]">
                              {order.products}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                                order.commission_status === 'approved'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {order.commission_status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-bold text-xs text-[#111827]">
                            ₹{Number(order.commission_earned).toFixed(2)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-6 py-12 text-center text-xs text-[#94A3B8]"
                        >
                          No referrals recorded yet. Share your referral link with patients to get started.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Commission Payout Account Details */}
            <form
              onSubmit={handleSavePayout}
              className="bg-white rounded-3xl border border-[#DCE5F2] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EBF2FC]">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-[#1E50A2] text-xs font-bold uppercase tracking-[0.16em]">
                    <Landmark className="w-4 h-4" />
                    <span>Commission Payout Account</span>
                  </div>
                  <p className="text-xs text-[#64748B]">
                    Add your bank account or UPI details to receive approved referral commissions.
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider self-start sm:self-center ${
                    hasPayoutReady
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {hasPayoutReady ? 'Payout Ready' : 'Setup Needed'}
                </span>
              </div>

              {payoutMessage.text && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-semibold text-center ${
                    payoutMessage.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {payoutMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Account Holder Name
                  </label>
                  <input
                    type="text"
                    placeholder="As per bank passbook"
                    value={payoutData.account_holder_name}
                    onChange={(e) =>
                      setPayoutData({ ...payoutData, account_holder_name: e.target.value })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. HDFC Bank, SBI"
                    value={payoutData.bank_name}
                    onChange={(e) =>
                      setPayoutData({ ...payoutData, bank_name: e.target.value })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Account Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter bank account number"
                    value={payoutData.account_number}
                    onChange={(e) =>
                      setPayoutData({ ...payoutData, account_number: e.target.value })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm font-mono focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. HDFC0001234"
                    value={payoutData.ifsc_code}
                    onChange={(e) =>
                      setPayoutData({
                        ...payoutData,
                        ifsc_code: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm font-mono uppercase focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. clinic@okicici"
                    value={payoutData.upi_id}
                    onChange={(e) =>
                      setPayoutData({ ...payoutData, upi_id: e.target.value })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    PAN Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="ABCDE1234F"
                    value={payoutData.pan_number}
                    onChange={(e) =>
                      setPayoutData({
                        ...payoutData,
                        pan_number: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] placeholder:text-[#94A3B8] px-4 py-3 rounded-xl text-sm font-mono uppercase focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                  <ShieldCheck className="w-4 h-4 text-[#1E50A2]" />
                  Used strictly by finance team for commission settlements
                </span>
                <button
                  type="submit"
                  disabled={payoutLoading}
                  className="px-7 py-3.5 rounded-full bg-[#1E50A2] hover:bg-[#163C7D] text-white font-semibold text-xs uppercase tracking-[0.16em] transition-all cursor-pointer disabled:opacity-60 shadow-sm shadow-[#1E50A2]/15"
                >
                  {payoutLoading ? 'Saving...' : 'Save Payout Details'}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT 5 Cols: Profile & Credentials Form */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#DCE5F2] shadow-2xs space-y-5">
              <div className="pb-4 border-b border-[#EBF2FC]">
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#111827]">
                  Profile &amp; Credentials
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Shown on your public doctor referral storefront.
                </p>
              </div>

              {editMessage.text && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-semibold text-center ${
                    editMessage.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {editMessage.text}
                </div>
              )}

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editFormData.name}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, name: e.target.value })
                      }
                      className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Specialty
                    </label>
                    <input
                      type="text"
                      value={editFormData.specialty}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, specialty: e.target.value })
                      }
                      className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Degree / Qualification
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. MBBS, MD"
                      value={editFormData.degree}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, degree: e.target.value })
                      }
                      className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Age
                    </label>
                    <input
                      type="number"
                      value={editFormData.age}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, age: e.target.value })
                      }
                      className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Certifications (One per line)
                  </label>
                  <textarea
                    placeholder="MBBS, MD..."
                    value={editFormData.certifications}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, certifications: e.target.value })
                    }
                    rows="3"
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Key Achievements (One per line)
                  </label>
                  <textarea
                    value={editFormData.achievements}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, achievements: e.target.value })
                    }
                    rows="2"
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Professional Bio
                  </label>
                  <textarea
                    value={editFormData.bio}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, bio: e.target.value })
                    }
                    rows="3"
                    className="w-full bg-[#F8FAFC] border border-[#DCE5F2] text-[#111827] px-4 py-3 rounded-xl text-sm focus:bg-white focus:border-[#1E50A2] transition-all outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manage Recommendations Section */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#DCE5F2] mt-8 shadow-2xs">
          <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#111827]">
                Featured Products on Your Profile
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                Select the formulas you want patients to see on your clinic referral page.
              </p>
            </div>
            <div className="px-5 py-2 bg-[#EBF2FC] text-[#1E50A2] rounded-full text-xs font-semibold">
              {
                (allProducts.length > 0
                  ? selectedProducts.filter((id) =>
                      allProducts.some((p) => Number(p.id) === id)
                    )
                  : selectedProducts
                ).length
              }{' '}
              Selected
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 max-h-[440px] overflow-y-auto pr-2">
            {allProducts.map((product) => {
              const isSelected = selectedProducts.includes(Number(product.id));
              const imageUrl = product.image_url
                ? product.image_url.startsWith('http')
                  ? product.image_url
                  : `${API_BASE_URL}admin/${product.image_url}`
                : 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=600';

              return (
                <div
                  key={product.id}
                  onClick={() => {
                    const idNum = Number(product.id);
                    if (isSelected) {
                      setSelectedProducts(selectedProducts.filter((id) => id !== idNum));
                    } else {
                      setSelectedProducts([...selectedProducts, idNum]);
                    }
                  }}
                  className={`relative cursor-pointer rounded-2xl overflow-hidden border transition-all duration-200 ${
                    isSelected
                      ? 'border-[#1E50A2] ring-2 ring-[#1E50A2]/20 bg-[#F4F8FE]'
                      : 'border-[#DCE5F2] hover:border-[#1E50A2]/40 bg-white'
                  }`}
                >
                  <div className="aspect-square bg-[#F8FAFC] overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 border-t border-[#EBF2FC] flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-[#111827] flex-1">
                      {product.name}
                    </p>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#1E50A2] shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Global Save Profile Action */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-4 mt-8">
          {editMessage.text && (
            <div
              className={`px-5 py-3 rounded-xl text-xs font-semibold ${
                editMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {editMessage.text}
            </div>
          )}
          <button
            type="button"
            onClick={async (e) => {
              e.preventDefault();
              setEditLoading(true);
              setEditMessage({ type: '', text: '' });
              try {
                const validSelected =
                  allProducts.length > 0
                    ? selectedProducts.filter((id) =>
                        allProducts.some((p) => Number(p.id) === id)
                      )
                    : selectedProducts;
                const payload = {
                  ...editFormData,
                  recommended_products: validSelected.join(','),
                  id: doctor.id,
                };
                const res = await fetch(API_BASE_URL + 'api/doctor_update.php', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
                });
                const data = await res.json();
                if (data.status === 'success') {
                  setEditMessage({
                    type: 'success',
                    text: 'Profile & featured stack saved!',
                  });
                  setDoctor(data.data);
                  setStats((prev) => (prev ? { ...prev, ...data.data } : data.data));
                  setSelectedProducts(validSelected);
                  localStorage.setItem('doctor_user', JSON.stringify(data.data));
                  setTimeout(() => setEditMessage({ type: '', text: '' }), 3000);
                } else {
                  setEditMessage({
                    type: 'error',
                    text: data.message || 'Failed to save changes',
                  });
                }
              } catch {
                setEditMessage({ type: 'error', text: 'Connection failed' });
              } finally {
                setEditLoading(false);
              }
            }}
            disabled={editLoading}
            className="w-full sm:w-auto px-10 py-4 bg-[#1E50A2] hover:bg-[#163C7D] text-white rounded-full font-semibold uppercase tracking-[0.18em] text-xs shadow-md shadow-[#1E50A2]/15 transition-all cursor-pointer disabled:opacity-60"
          >
            {editLoading ? 'Saving Changes...' : 'Save Profile & Products'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
