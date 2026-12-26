// src/components/Navbar.jsx
import { API_BASE_URL } from '../config';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Menu,
  X,
  User,
  LogOut,
  Heart,
  Search,
  ArrowRight,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  const readStoredUser = () => {
    try {
      const userStr = localStorage.getItem('customer_user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  };

  const [customerUser, setCustomerUser] = useState(() => readStoredUser());
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const [navSearch, setNavSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}api/categories.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === 'success' && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onStorage = () => setCustomerUser(readStoredUser());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const q = navSearch.trim();
    if (q.length <= 1) return undefined;

    const timer = setTimeout(() => {
      setIsSearching(true);
      fetch(`${API_BASE_URL}api/products.php?search=${encodeURIComponent(q)}&limit=5`)
        .then((res) => res.json())
        .then((data) => {
          if (data.status === 'success') {
            setSearchResults(data.data || []);
          }
          setIsSearching(false);
        })
        .catch(() => setIsSearching(false));
    }, 280);

    return () => clearTimeout(timer);
  }, [navSearch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('customer_user');
    setCustomerUser(null);
    navigate('/login');
  };

  const onSearchSubmit = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/shop?search=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch('');
      setIsSearchOpen(false);
      setIsMenuOpen(false);
    }
  };

  return (
    <div
      ref={searchRef}
      className="bg-white/96 backdrop-blur-xl border-b border-[#E5E1D8] shadow-[0_4px_20px_rgba(16,38,72,0.04)] relative z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Hamburger (mobile) + Crisp Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Toggle Menu"
            className="lg:hidden w-9 h-9 rounded-full bg-[#F2F6FB] text-[#111827] flex items-center justify-center cursor-pointer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={19} strokeWidth={1.8} /> : <Menu size={19} strokeWidth={1.8} />}
          </button>

          <Link
            to="/"
            className="text-base sm:text-xl tracking-[0.12em] no-underline flex items-center shrink-0 group"
          >
            <span className="text-[#111827] font-bold uppercase">BIOHACKER&apos;S</span>
            <span className="text-[#1E50A2] font-light ml-1.5 uppercase group-hover:text-[#163C7D] transition-colors">
              FUEL
            </span>
          </Link>
        </div>

        {/* Center Navigation (Highseller-inspired clean links + dropdowns + CTA badge pill) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          {/* Shop Dropdown */}
          <div className="relative group py-2">
            <Link
              to="/shop"
              className={`inline-flex items-center gap-1 text-xs font-semibold tracking-wide transition-colors no-underline ${
                location.pathname === '/shop'
                  ? 'text-[#1E50A2]'
                  : 'text-[#374151] hover:text-[#1E50A2]'
              }`}
            >
              <span>Shop</span>
              <ChevronDown size={13} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
            </Link>

            <div className="absolute left-0 top-full pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1.5 group-hover:translate-y-0 z-50">
              <div className="bg-white border border-[#DCE5F2] rounded-2xl shadow-xl p-2 flex flex-col">
                <Link
                  to="/shop"
                  className="px-3.5 py-2.5 text-xs font-semibold text-[#1E50A2] bg-[#F2F6FC] rounded-xl no-underline mb-1"
                >
                  All Formulations
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id || cat.name}
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="px-3.5 py-2 text-xs font-medium text-[#374151] hover:text-[#1E50A2] hover:bg-[#F7F9FD] rounded-xl transition-colors no-underline"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Science Dropdown */}
          <div className="relative group py-2">
            <Link
              to="/science"
              className={`inline-flex items-center gap-1 text-xs font-semibold tracking-wide transition-colors no-underline ${
                location.pathname === '/science'
                  ? 'text-[#1E50A2]'
                  : 'text-[#374151] hover:text-[#1E50A2]'
              }`}
            >
              <span>Science</span>
              <ChevronDown size={13} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
            </Link>
            <div className="absolute left-0 top-full pt-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1.5 group-hover:translate-y-0 z-50">
              <div className="bg-white border border-[#DCE5F2] rounded-2xl shadow-xl p-2 flex flex-col">
                <Link
                  to="/science"
                  className="px-3.5 py-2.5 text-xs font-medium text-[#374151] hover:text-[#1E50A2] hover:bg-[#F7F9FD] rounded-xl no-underline"
                >
                  Molecular Science Hub
                </Link>
                <Link
                  to="/quiz"
                  className="px-3.5 py-2.5 text-xs font-medium text-[#374151] hover:text-[#1E50A2] hover:bg-[#F7F9FD] rounded-xl no-underline"
                >
                  Longevity Score Quiz
                </Link>
              </div>
            </div>
          </div>

          {[
            { label: 'Programs', path: '/longevity-programs' },
            { label: 'About', path: '/about' },
            { label: 'Clinics', path: '/doctor/join' },
            { label: 'Contact', path: '/contact' },
          ].map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-xs font-semibold tracking-wide transition-colors no-underline ${
                  isActive ? 'text-[#1E50A2]' : 'text-[#374151] hover:text-[#1E50A2]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="w-1.5 h-1.5 rounded-full bg-[#1E50A2] absolute left-1/2 -translate-x-1/2 bottom-0"
                  />
                )}
              </Link>
            );
          })}

          {/* Featured Highlight Pill CTA inside Navbar (Highseller green-pill inspiration -> Cobalt Blue) */}
          <Link
            to="/quiz"
            className="inline-flex items-center gap-1.5 bg-[#1E50A2] hover:bg-[#163C7D] text-white text-[11px] font-semibold px-4 py-2 rounded-full shadow-sm shadow-[#1E50A2]/20 transition-all no-underline"
          >
            <Sparkles size={12} />
            <span>Take Quiz</span>
          </Link>
        </nav>

        {/* Right Clean Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label="Toggle Search"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isSearchOpen
                ? 'bg-[#1E50A2] text-white'
                : 'text-[#374151] hover:text-[#1E50A2] hover:bg-[#F2F6FB]'
            }`}
          >
            {isSearchOpen ? <X size={18} strokeWidth={1.8} /> : <Search size={18} strokeWidth={1.8} />}
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden sm:inline-flex w-9 h-9 rounded-full items-center justify-center text-[#374151] hover:text-[#1E50A2] hover:bg-[#F2F6FB] transition-colors"
          >
            <Heart size={18} strokeWidth={1.8} />
          </Link>

          {customerUser ? (
            <div className="relative group">
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="w-9 h-9 rounded-full bg-[#EBF2FC] border border-[#C6DAF7] text-[#1E50A2] font-bold text-xs flex items-center justify-center hover:bg-[#1E50A2] hover:text-white transition-all cursor-pointer"
              >
                {customerUser.name.charAt(0).toUpperCase()}
              </button>

              <div className="absolute right-0 top-full pt-2.5 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 translate-y-1.5 group-hover:translate-y-0">
                <div className="bg-white border border-[#E5E1D8] rounded-2xl shadow-xl overflow-hidden">
                  <div className="p-4 border-b border-[#EFECE5] bg-[#FAF9F6]">
                    <p className="text-[9px] font-bold text-[#64748B] uppercase tracking-[0.2em]">
                      Signed in as
                    </p>
                    <p className="text-xs font-bold text-[#111827] truncate mt-0.5">
                      {customerUser.name}
                    </p>
                  </div>
                  <div className="p-2 flex flex-col">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-[#374151] hover:text-[#1E50A2] hover:bg-[#F2F6FC] rounded-xl transition-colors no-underline"
                    >
                      <User size={14} /> My Profile &amp; Orders
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-left cursor-pointer"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              aria-label="Account"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#374151] hover:text-[#1E50A2] hover:bg-[#F2F6FB] transition-colors"
            >
              <User size={18} strokeWidth={1.8} />
            </Link>
          )}

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#374151] hover:text-[#1E50A2] hover:bg-[#F2F6FB] transition-colors"
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
            <span className="absolute -top-0.5 -right-0.5 bg-[#1E50A2] text-white text-[9px] font-bold min-w-[17px] h-[17px] px-1 flex items-center justify-center rounded-full shadow-xs">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Inline Search Drawer */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#E5E1D8] bg-white overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
              <form onSubmit={onSearchSubmit} className="relative flex items-center">
                <Search size={16} className="absolute left-4 text-[#64748B]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search cellular formulas, vitamins, minerals..."
                  value={navSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNavSearch(val);
                    if (val.trim().length <= 1) {
                      setSearchResults([]);
                      setIsSearching(false);
                    }
                  }}
                  className="w-full bg-[#F7F5F0] border border-[#E5E1D8] focus:border-[#1E50A2] rounded-full py-3 pl-11 pr-24 text-xs sm:text-sm text-[#111827] placeholder:text-[#94A3B8] outline-none transition-colors"
                />
                {isSearching ? (
                  <div className="absolute right-4 w-4 h-4 border-2 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
                ) : (
                  <button
                    type="submit"
                    className="absolute right-2 bg-[#1E50A2] hover:bg-[#163C7D] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    Search
                  </button>
                )}
              </form>

              {searchResults.length > 0 && (
                <div className="mt-3 border border-[#E5E1D8] rounded-2xl bg-white divide-y divide-[#F1EFE9] overflow-hidden shadow-lg">
                  {searchResults.map((product) => {
                    const img = product.image_url
                      ? product.image_url.startsWith('http')
                        ? product.image_url
                        : `${API_BASE_URL}admin/${product.image_url}`
                      : '';
                    return (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setNavSearch('');
                        }}
                        className="flex items-center gap-3.5 p-3 hover:bg-[#F7F9FD] transition-colors no-underline group"
                      >
                        <div className="w-11 h-11 bg-[#F2F6FC] rounded-xl p-1.5 shrink-0 flex items-center justify-center">
                          <img src={img} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-[#111827] truncate group-hover:text-[#1E50A2]">
                            {product.name}
                          </h4>
                          <p className="text-[11px] text-[#64748B] font-medium">
                            ₹{parseFloat(product.price).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <ArrowRight size={14} className="text-[#94A3B8] group-hover:text-[#1E50A2] group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#FAF9F6] border-b border-[#E5E1D8] shadow-2xl px-6 py-5 max-h-[80vh] overflow-y-auto z-50"
          >
            <div className="flex flex-col divide-y divide-[#EAE6DC]">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/shop' },
                { label: 'Science Hub', path: '/science' },
                { label: 'Longevity Programs', path: '/longevity-programs' },
                { label: 'Longevity Score Quiz', path: '/quiz' },
                { label: 'About Us', path: '/about' },
                { label: 'Clinics & Doctors', path: '/doctor/join' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3.5 text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-between no-underline ${
                    location.pathname === item.path ? 'text-[#1E50A2]' : 'text-[#1F2937]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={13} className="text-[#94A3B8]" />
                </Link>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#E5E1D8] flex flex-col gap-2">
              {customerUser ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full py-3 rounded-full bg-[#EBF2FC] text-[#1E50A2] text-center text-[11px] font-bold uppercase tracking-widest no-underline"
                  >
                    My Profile ({customerUser.name.split(' ')[0]})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full py-3 rounded-full bg-rose-50 text-rose-600 text-[11px] font-bold uppercase tracking-widest cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-3.5 rounded-full bg-[#1E50A2] text-white text-center text-[11px] font-bold uppercase tracking-widest no-underline shadow-sm"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
