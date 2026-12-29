import { API_BASE_URL } from '../config';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Stethoscope, ArrowRight } from 'lucide-react';

const DoctorLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_BASE_URL + 'api/doctor_auth.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        localStorage.setItem('doctor_user', JSON.stringify(data.data));
        navigate('/doctor/dashboard');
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#DCE5F2] shadow-sm overflow-hidden">
        {/* Clean Header */}
        <div className="bg-gradient-to-br from-[#F4F8FE] to-white border-b border-[#EBF2FC] px-8 py-10 text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#1E50A2]">
            <Stethoscope className="w-3.5 h-3.5" /> Partner Sign In
          </div>
          <h1 className="text-3xl font-semibold text-[#111827] tracking-tight">
            Doctor Portal
          </h1>
          <p className="text-sm text-[#64748B]">
            Access referrals, payout account settings, and featured formulas.
          </p>
        </div>

        {/* Form */}
        <div className="p-8 sm:p-10">
          {error && (
            <div className="mb-6 p-4 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-sm font-semibold text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                placeholder="doctor@clinic.com"
                className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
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
                placeholder="••••••••"
                className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-5 border-t border-[#EBF2FC]">
              <p className="text-xs text-[#64748B]">
                Not a partner yet?{' '}
                <Link
                  to="/doctor/join"
                  className="text-[#1E50A2] font-semibold hover:underline no-underline"
                >
                  Apply Here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;
