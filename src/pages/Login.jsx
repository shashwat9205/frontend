import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
  normalizePhoneDigits,
  sendWidgetOtp,
  verifyWidgetOtp,
  retryWidgetOtp,
} from '../utils/msg91Widget';

const Login = () => {
  const [loginMode, setLoginMode] = useState('otp'); // 'otp' | 'password'
  const [formData, setFormData] = useState({ email: '', password: '' });

  // OTP Login state
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneInput, setPhoneInput] = useState('');
  const [normalizedPhone, setNormalizedPhone] = useState('');
  const [reqId, setReqId] = useState('');
  const [otp, setOtp] = useState('');
  const [otpStep, setOtpStep] = useState('phone'); // 'phone' | 'verify' | 'complete_profile'
  const [resendTimer, setResendTimer] = useState(0);

  // First-time OTP user profile completion state
  const [otpToken, setOtpToken] = useState('');
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');

  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (resendTimer <= 0) return undefined;
    const id = setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const completeAuthRedirect = (userData) => {
    localStorage.setItem('customer_user', JSON.stringify(userData));
    window.dispatchEvent(new Event('storage'));
    const params = new URLSearchParams(location.search);
    const redirect = params.get('redirect');
    navigate(redirect || '/');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendLoginOtp = async (e) => {
    e.preventDefault();
    const digits = normalizePhoneDigits(phoneInput, countryCode);
    if (!digits) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    setError('');
    setInfoMessage('');

    try {
      const result = await sendWidgetOtp(digits);
      setNormalizedPhone(`+${digits}`);
      setReqId(result.reqId || '');
      setOtpStep('verify');
      setResendTimer(15);
      setInfoMessage(`OTP sent to +${digits}. Please check your SMS.`);
    } catch (err) {
      console.error('Send login OTP error:', err);
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    setError('');
    setInfoMessage('');

    try {
      await retryWidgetOtp(reqId, '11');
      setResendTimer(15);
      setInfoMessage(`OTP resent to ${normalizedPhone}.`);
    } catch (err) {
      console.error('Resend OTP error:', err);
      setError(err.message || 'Could not resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyLoginOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      setError('Please enter the OTP sent to your mobile.');
      return;
    }

    setLoading(true);
    setError('');
    setInfoMessage('');

    try {
      const { accessToken } = await verifyWidgetOtp(otp, reqId);

      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'widget_login',
          access_token: accessToken,
        }),
      });
      const data = await response.json();

      if (data.status === 'success') {
        completeAuthRedirect(data.data);
      } else if (data.status === 'needs_profile') {
        setOtpToken(data.otp_token);
        setNormalizedPhone(data.phone || normalizedPhone);
        setOtpStep('complete_profile');
        setInfoMessage(data.message || 'Mobile verified! Add your name and email to continue.');
      } else {
        setError(data.message || 'Login verification failed.');
      }
    } catch (err) {
      console.error('Verify login OTP error:', err);
      setError(err.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async (e) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) {
      setError('Please enter your name and email address.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'complete_otp_signup',
          phone: normalizedPhone,
          otp_token: otpToken,
          name: profileName.trim(),
          email: profileEmail.trim(),
        }),
      });
      const data = await response.json();

      if (data.status === 'success') {
        completeAuthRedirect(data.data);
      } else {
        setError(data.message || 'Could not complete account setup.');
      }
    } catch (err) {
      console.error('Complete profile error:', err);
      setError('Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setInfoMessage('');

    try {
      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, action: 'login' }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        completeAuthRedirect(data.data);
      } else {
        setError(data.message || 'Login failed.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (mode) => {
    setLoginMode(mode);
    setError('');
    setInfoMessage('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 text-[#111827]">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2] block">
            Account Access
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
            Welcome Back
          </h1>
          <p className="text-[#64748B] text-sm">
            Sign in to your Biohacker&apos;s Fuel account
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 gap-1.5 bg-white border border-[#DCE5F2] p-1.5 rounded-full shadow-2xs">
          <button
            type="button"
            onClick={() => switchMode('otp')}
            className={`py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              loginMode === 'otp'
                ? 'bg-[#1E50A2] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#1E50A2]'
            }`}
          >
            Mobile OTP
          </button>
          <button
            type="button"
            onClick={() => switchMode('password')}
            className={`py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              loginMode === 'password'
                ? 'bg-[#1E50A2] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#1E50A2]'
            }`}
          >
            Email &amp; Password
          </button>
        </div>

        {/* Form Card */}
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

          {loginMode === 'otp' ? (
            <>
              <div id="msg91-captcha-container" className="mb-2" />

              {otpStep === 'phone' && (
                <form onSubmit={handleSendLoginOtp} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Mobile Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-3 py-3.5 rounded-xl outline-none focus:border-[#1E50A2] text-sm font-semibold"
                      >
                        <option value="+91">+91 (IN)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+971">+971 (UAE)</option>
                      </select>
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="98765 43210"
                        required
                        className="flex-1 text-[#111827] bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                      />
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      Works for all users — existing customers or quick 1-step signup.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 ${
                      loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Sending OTP...' : 'Send Login OTP'}
                  </button>
                </form>
              )}

              {otpStep === 'verify' && (
                <form onSubmit={handleVerifyLoginOtp} className="space-y-5">
                  <div className="text-center">
                    <p className="text-xs text-[#64748B]">
                      Enter the verification code sent to{' '}
                      <span className="font-semibold text-[#111827]">{normalizedPhone}</span>
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      OTP Code
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter OTP"
                      maxLength={8}
                      required
                      className="w-full bg-[#F8FAFC] border text-[#111827] border-[#DCE5F2] p-4 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-base font-bold text-center tracking-[0.35em]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 ${
                      loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign In'}
                  </button>

                  <div className="flex items-center justify-between pt-2 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setOtpStep('phone');
                        setOtp('');
                        setError('');
                        setInfoMessage('');
                      }}
                      className="text-[#64748B] hover:text-[#111827] cursor-pointer"
                    >
                      Change Number
                    </button>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0 || loading}
                      className={`${
                        resendTimer > 0
                          ? 'text-[#94A3B8] cursor-not-allowed'
                          : 'text-[#1E50A2] hover:underline cursor-pointer'
                      }`}
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                    </button>
                  </div>
                </form>
              )}

              {otpStep === 'complete_profile' && (
                <form onSubmit={handleCompleteProfile} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      Email Address (For Order Invoices)
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 ${
                      loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Finishing Setup...' : 'Continue to Account'}
                  </button>
                </form>
              )}
            </>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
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
                  className="text-[#111827] w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('otp')}
                    className="text-xs font-semibold text-[#1E50A2] hover:underline cursor-pointer"
                  >
                    Use Mobile OTP instead
                  </button>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#F8FAFC] border text-[#111827] border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 mt-2 ${
                  loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          <div className="text-center pt-5 mt-5 border-t border-[#EBF2FC]">
            <p className="text-xs text-[#64748B]">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="text-[#1E50A2] font-semibold hover:underline no-underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
