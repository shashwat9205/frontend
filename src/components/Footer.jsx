// src/components/Footer.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { ArrowRight, Check } from 'lucide-react';
import { API_BASE_URL } from '../config';

const Footer = () => {
  const [categories, setCategories] = useState([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}api/categories.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === 'success' && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch((err) => console.error('Error fetching footer categories:', err));
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#EEF3FA] text-[#111827] pt-16 pb-10 border-t border-[#D8E3F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#D8E3F2]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center text-xl tracking-[0.16em] no-underline">
              <span className="text-[#111827] font-semibold uppercase">BIOHACKER&apos;S</span>
              <span className="text-[#1E50A2] font-light ml-1.5 uppercase">FUEL</span>
            </Link>
            <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed max-w-sm font-normal">
              Precision liposomal nutrition and board-led cellular longevity protocols designed for modern daily vitality.
            </p>
            <div className="flex gap-3 pt-1">
              {[
                { icon: <FaInstagram size={14} />, label: 'Instagram' },
                { icon: <FaFacebookF size={14} />, label: 'Facebook' },
                { icon: <FaTwitter size={14} />, label: 'Twitter' },
                { icon: <FaYoutube size={14} />, label: 'YouTube' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white border border-[#D4E0F0] text-[#1E50A2] flex items-center justify-center hover:bg-[#1E50A2] hover:text-white hover:border-[#1E50A2] transition-all duration-300 shadow-2xs"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories Column (Dynamic) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[10px] font-bold text-[#1E50A2] mb-5 uppercase tracking-[0.22em]">
              Formulations
            </h4>
            <ul className="space-y-3 text-xs font-medium">
              <li>
                <Link to="/shop" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.id || cat.name}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[10px] font-bold text-[#1E50A2] mb-5 uppercase tracking-[0.22em]">
              Longevity Hub
            </h4>
            <ul className="space-y-3 text-xs font-medium">
              <li>
                <Link to="/science" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  Science Hub
                </Link>
              </li>
              <li>
                <Link to="/longevity-programs" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  365 &amp; 30 Programs
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  Longevity Score Quiz
                </Link>
              </li>
              <li>
                <Link to="/doctor/join" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  Partner Clinics
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#4B5563] hover:text-[#1E50A2] transition-colors no-underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-sans text-[10px] font-bold text-[#1E50A2] uppercase tracking-[0.22em]">
              Research Dispatches
            </h4>
            <p className="text-[#4B5563] text-xs leading-relaxed">
              Receive molecular formulation updates, clinical insights, and early access to new releases.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                required
                className="flex-1 bg-white border border-[#D4E0F0] focus:border-[#1E50A2] px-4 py-3 rounded-full outline-none text-xs text-[#111827] placeholder:text-[#94A3B8] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#1E50A2] hover:bg-[#163C7D] text-white px-6 py-3 rounded-full font-semibold uppercase tracking-[0.18em] text-[10px] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-sm"
              >
                {subscribed ? (
                  <>
                    <Check size={13} /> Joined
                  </>
                ) : (
                  <>
                    Join <ArrowRight size={13} />
                  </>
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] font-medium text-[#1E50A2]">
                Thank you for subscribing to Biohacker&apos;s Fuel dispatches.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[#64748B] text-[10px] font-semibold uppercase tracking-[0.18em]">
          <p>&copy; 2026 Biohacker&apos;s Fuel. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a
              href="https://hrntechsolutions.com/"
              className="text-[#1E50A2] hover:underline no-underline"
            >
              HRN Tech Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
