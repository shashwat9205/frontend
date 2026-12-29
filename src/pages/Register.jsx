import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  normalizePhoneDigits,
  sendWidgetOtp,
  verifyWidgetOtp,
  retryWidgetOtp,
} from '../utils/msg91Widget';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', otp: '' });
  const [otpSent, setOtpSent] = useState(false);
  const [reqId, setReqId] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [infoMessage, setInfoMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (resendTimer <= 0) return undefined;
    const id = setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError('Please fill in Name, Email, Password, and Mobile number first.');
      return;
    }

    const digits = normalizePhoneDigits(formData.phone, '+91');
    if (!digits) {
      setError('Please enter a valid 10-digit mobile number (e.g. 9876543210 or +919876543210).');
      return;
    }

    setOtpLoading(true);
    setError('');
    setInfoMessage('');

    try {
      // Check email availability before sending SMS OTP
      const checkRes = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'check_register_availability',
          email: formData.email.trim(),
        }),
      });
      const checkData = await checkRes.json();
      if (checkData.status !== 'success') {
        setError(checkData.message || 'This email is already registered.');
        setOtpLoading(false);
        return;
      }

      const result = await sendWidgetOtp(digits);
      setFormData((prev) => ({ ...prev, phone: `+${digits}` }));
      setReqId(result.reqId || '');
      setOtpSent(true);
      setResendTimer(15);
      setInfoMessage(`OTP sent to +${digits}. Please check your SMS.`);
    } catch (err) {
      console.error('Send OTP error:', err);
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setOtpLoading(true);
    setError('');
    setInfoMessage('');

    try {
      await retryWidgetOtp(reqId, '11');
      setResendTimer(15);
      setInfoMessage(`OTP resent to ${formData.phone}.`);
    } catch (err) {
      console.error('Resend OTP error:', err);
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpSent) {
      setError('Please request and verify an OTP code first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { accessToken } = await verifyWidgetOtp(formData.otp, reqId);

      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'widget_register',
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          access_token: accessToken,
        }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        localStorage.setItem('customer_user', JSON.stringify(data.data));
        window.dispatchEvent(new Event('storage'));
        navigate('/');
      } else {
        setError(data.message || 'Registration failed.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Failed to verify OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 text-[#111827]">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2] block">
            Join Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
            Create Account
          </h1>
          <p className="text-[#64748B] text-sm">
            Join the Biohacker&apos;s Fuel community
          </p>
        </div>

        {/* Form */}
        <div className="bg-white p-7 sm:p-9 rounded-3xl border border-[#DCE5F2] shadow-2xs">
          {error && (
            <div className="mb-5 p-3.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {infoMessage && (
            <div className="mb-5 p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold text-center">
              {infoMessage}
            </div>
          )}

          <div id="msg91-captcha-container" className="mb-2" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={otpSent}
                className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm disabled:opacity-50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={otpSent}
                className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm disabled:opacity-50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                disabled={otpSent}
                className="w-full bg-[#F8FAFC] border text-[#111827] border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm disabled:opacity-50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Mobile Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="9876543210 or +919876543210"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={otpSent}
                className="w-full bg-[#F8FAFC] border text-[#111827] border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm disabled:opacity-50"
              />
              <p className="text-[11px] text-[#64748B]">
                10-digit Indian numbers default to +91 automatically
              </p>
            </div>

            {!otpSent ? (
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={otpLoading}
                className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 mt-2 ${
                  otpLoading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {otpLoading ? 'Sending Verification OTP...' : 'Send Verification OTP'}
              </button>
            ) : (
              <>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      OTP Code
                    </label>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0 || otpLoading}
                      className={`text-xs font-semibold ${
                        resendTimer > 0
                          ? 'text-[#94A3B8] cursor-not-allowed'
                          : 'text-[#1E50A2] hover:underline cursor-pointer'
                      }`}
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                    </button>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    required
                    placeholder="Enter OTP"
                    maxLength={8}
                    className="w-full bg-[#F8FAFC] border text-[#111827] border-[#DCE5F2] p-4 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-base font-bold text-center tracking-widest"
                  />
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setInfoMessage('');
                    }}
                    className="w-1/3 bg-white border border-[#DCE5F2] text-[#4B5563] py-4 rounded-full font-semibold uppercase tracking-wider text-[11px] hover:border-[#1E50A2] transition-all cursor-pointer"
                  >
                    Change
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-2/3 bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.16em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 ${
                      loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign Up'}
                  </button>
                </div>
              </>
            )}

            <div className="text-center pt-5 border-t border-[#EBF2FC]">
              <p className="text-xs text-[#64748B]">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-[#1E50A2] font-semibold hover:underline no-underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
