import { API_BASE_URL } from '../config';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ArrowRight } from 'lucide-react';

const DoctorJoin = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialty: '',
    bio: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch(API_BASE_URL + 'api/doctor_register.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setMessage({
          type: 'success',
          text: 'Application submitted successfully! Our medical team will review your profile shortly.',
        });
        setFormData({ name: '', email: '', password: '', specialty: '', bio: '' });
      } else {
        setMessage({
          type: 'error',
          text: data.message || 'An error occurred during registration.',
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      setMessage({ type: 'error', text: 'Failed to connect to the server.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-[#DCE5F2] shadow-sm overflow-hidden">
        {/* Clean Light Header */}
        <div className="bg-gradient-to-br from-[#F4F8FE] to-white border-b border-[#EBF2FC] px-8 sm:px-12 py-10 text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#1E50A2]">
            <Stethoscope className="w-3.5 h-3.5" /> Practitioner Network
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Partner With Biohacker&apos;s Fuel
          </h1>
          <p className="text-sm text-[#64748B] max-w-md mx-auto leading-relaxed">
            Apply to launch your verified clinician referral portal and prescribe science-led longevity formulas.
          </p>
        </div>

        {/* Form */}
        <div className="p-8 sm:p-12">
          {message.text && (
            <div
              className={`mb-6 p-4 rounded-xl text-sm font-semibold text-center ${
                message.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Dr. Urvi Panchal"
                  className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  Email Address *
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Create a strong password"
                  className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  Specialty *
                </label>
                <input
                  type="text"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Dermatology, Preventive Medicine"
                  className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Professional Bio *
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Share your clinical background, qualifications, and focus areas..."
                className="w-full bg-[#F8FAFC] text-[#111827] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-[#1E50A2] transition-all text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all shadow-sm shadow-[#1E50A2]/20 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Submitting Application...' : 'Submit Application'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-5 border-t border-[#EBF2FC]">
              <p className="text-xs text-[#64748B]">
                Already a registered practitioner?{' '}
                <Link
                  to="/doctor/login"
                  className="text-[#1E50A2] font-semibold hover:underline no-underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DoctorJoin;
