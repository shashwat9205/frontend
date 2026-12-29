import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ firstName: '', lastName: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] block">
              Connect
            </span>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#111827]">
              Get in Touch
            </h1>
            <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
              Questions about our formulations, longevity programmes, or clinic partnerships? Reach out to our advisory support team.
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-[#E5E1D8]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-0.5">
                  Protocol Email Support
                </p>
                <a
                  href="mailto:support@biohackersfuel.com"
                  className="text-base sm:text-lg font-semibold text-[#111827] hover:text-[#1E50A2] transition-colors no-underline"
                >
                  support@biohackersfuel.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-0.5">
                  Advisory Line
                </p>
                <p className="text-base sm:text-lg font-semibold text-[#111827]">
                  +91 98765 43210
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#DCE5F2] p-7 sm:p-10 rounded-3xl shadow-2xs space-y-6">
          {submitted && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Thank you! Your inquiry has been received by our care team.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  First Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1E50A2] transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  Last Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1E50A2] transition-all"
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
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1E50A2] transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                How Can We Help?
              </label>
              <textarea
                required
                rows="4"
                placeholder="Share your questions regarding protocols, dosage, or orders..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#F8FAFC] border border-[#DCE5F2] px-4 py-3.5 rounded-xl outline-none text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1E50A2] transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-4 rounded-full font-semibold uppercase tracking-[0.18em] text-xs shadow-sm shadow-[#1E50A2]/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Send Inquiry</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
