import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = () => {
  const [loginMode, setLoginMode] = useState('otp'); // 'otp' | 'password'
  const [formData, setFormData] = useState({ email: '', password: '' });

  // OTP Login state
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneInput, setPhoneInput] = useState('');
  const [normalizedPhone, setNormalizedPhone] = useState('');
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

  const buildFullPhone = () => {
    const cleaned = phoneInput.replace(/[\s()-]/g, '');
    if (cleaned.startsWith('+')) return cleaned;
    const digits = cleaned.replace(/\D/g, '');
    if (digits.length === 10) return `${countryCode}${digits}`;
    return `+${digits}`;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendLoginOtp = async (e) => {
    e.preventDefault();
    const digitsOnly = phoneInput.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const fullPhone = buildFullPhone();
    setLoading(true);
    setError('');
    setInfoMessage('');

    try {
      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send_login_otp', phone: fullPhone }),
      });
      const data = await response.json();

      if (data.status === 'success') {
        setNormalizedPhone(data.phone || fullPhone);
        setOtpStep('verify');
        setResendTimer(30);
        setInfoMessage(data.message || `OTP sent to ${data.phone || fullPhone}`);
      } else {
        setError(data.message || 'Failed to send OTP.');
      }
    } catch (err) {
      console.error('Send login OTP error:', err);
      setError('Failed to connect to the server.');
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
      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'resend_otp',
          phone: normalizedPhone || buildFullPhone(),
        }),
      });
      const data = await response.json();
      if (data.status === 'success') {
        setResendTimer(30);
        setInfoMessage(data.message || 'OTP resent successfully.');
      } else {
        setError(data.message || 'Could not resend OTP.');
      }
    } catch (err) {
      console.error('Resend OTP error:', err);
      setError('Failed to connect to the server.');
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
      const response = await fetch(API_BASE_URL + 'api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify_login_otp',
          phone: normalizedPhone || buildFullPhone(),
          otp: otp.trim(),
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
        setError(data.message || 'Invalid or expired OTP.');
      }
    } catch (err) {
      console.error('Verify login OTP error:', err);
      setError('Failed to connect to the server.');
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
    <div className="min-h-screen bg-white flex items-center justify-center py-20 px-6">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-2 text-primary">Welcome Back</h2>
          <p className="text-gray-500 text-sm font-medium text-primary">Sign in to your Biohacker's Fuel account</p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => switchMode('otp')}
            className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
              loginMode === 'otp' ? 'bg-black text-white shadow-sm' : 'text-gray-500 hover:text-black'
            }`}
          >
            Mobile OTP
          </button>
          <button
            type="button"
            onClick={() => switchMode('password')}
            className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
              loginMode === 'password' ? 'bg-black text-white shadow-sm' : 'text-gray-500 hover:text-black'
            }`}
          >
            Email &amp; Password
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-gray-50 p-8 sm:p-10 rounded-3xl border border-gray-100">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-800 border border-red-200 rounded-xl text-xs font-bold text-center">
              {error}
            </div>
          )}

          {infoMessage && (
            <div className="mb-6 p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl text-xs font-bold text-center">
              {infoMessage}
            </div>
          )}

          {loginMode === 'otp' ? (
            <>
              {otpStep === 'phone' && (
                <form onSubmit={handleSendLoginOtp} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Mobile Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-white text-black border border-gray-200 px-3 py-4 rounded-xl outline-none focus:border-primary text-sm font-bold"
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
                        className="flex-1 text-black bg-white border border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-sm font-medium"
                      />
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold">
                      Works for all users — existing customers or quick 1-step signup.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all shadow-xl ${
                      loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Sending OTP...' : 'Send Login OTP'}
                  </button>
                </form>
              )}

              {otpStep === 'verify' && (
                <form onSubmit={handleVerifyLoginOtp} className="space-y-6">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 font-medium">
                      Enter the verification code sent to{' '}
                      <span className="font-bold text-black">{normalizedPhone}</span>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      OTP Code
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter OTP"
                      maxLength={6}
                      required
                      className="w-full bg-white border text-black border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-base font-black text-center tracking-[0.35em]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all shadow-xl ${
                      loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign In'}
                  </button>

                  <div className="flex items-center justify-between pt-2 text-[10px] font-black uppercase tracking-widest">
                    <button
                      type="button"
                      onClick={() => {
                        setOtpStep('phone');
                        setOtp('');
                        setError('');
                        setInfoMessage('');
                      }}
                      className="text-gray-500 hover:text-black cursor-pointer"
                    >
                      Change Number
                    </button>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0 || loading}
                      className={`${
                        resendTimer > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-black hover:text-primary cursor-pointer'
                      }`}
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                    </button>
                  </div>
                </form>
              )}

              {otpStep === 'complete_profile' && (
                <form onSubmit={handleCompleteProfile} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full bg-white text-black border border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-sm font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Email Address (For Order Invoices)
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full bg-white text-black border border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-sm font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all shadow-xl ${
                      loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {loading ? 'Finishing Setup...' : 'Continue to Account'}
                  </button>
                </form>
              )}
            </>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="text-black w-full bg-white border border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-sm font-medium"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Password</label>
                  <button
                    type="button"
                    onClick={() => switchMode('otp')}
                    className="text-[10px] font-bold text-gray-400 hover:text-primary cursor-pointer"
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
                  className="w-full bg-white border text-black border-gray-200 p-4 rounded-xl outline-none focus:border-primary transition-all text-sm font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all shadow-xl mt-4 ${
                  loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          <div className="text-center pt-6 mt-6 border-t border-gray-200/70">
            <p className="text-xs text-gray-500 font-medium">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-black font-bold border-b border-black pb-0.5 hover:text-primary hover:border-primary transition-colors"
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
