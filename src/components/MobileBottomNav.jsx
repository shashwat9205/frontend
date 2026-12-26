// src/components/MobileBottomNav.jsx
import { API_BASE_URL } from '../config';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const MobileBottomNav = () => {
  const location = useLocation();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef(null);

  const activeBrand = localStorage.getItem('activeBrand') || 'Brand 1';
  const cartCount = cart ? cart.reduce((total, item) => total + (item.quantity || item.qty || 1), 0) : 0;
  const wishlistCount = wishlist ? wishlist.length : 0;

  useEffect(() => {
    if (!isSearchOpen) return undefined;

    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim().length > 1) {
        setIsSearching(true);
        fetch(
          `${API_BASE_URL}api/products.php?brand=${encodeURIComponent(activeBrand)}&search=${encodeURIComponent(searchQuery)}`
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.status === 'success') {
              setSearchResults(data.data || []);
            } else {
              setSearchResults([]);
            }
            setIsSearching(false);
          })
          .catch(() => setIsSearching(false));
      } else {
        setSearchResults([]);
      }
    }, 280);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, isSearchOpen, activeBrand]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current.focus();
      }, 100);
    }
  }, [isSearchOpen]);

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/' && !isSearchOpen;
    }
    return location.pathname.startsWith(path) && !isSearchOpen;
  };

  const popularTags = ['Astaxanthin', 'Liposomal', 'Magnesium', 'Quercetin', 'Omega 3', 'Glutathione'];

  return (
    <>
      {/* Light Editorial Mobile Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 w-full bg-[#FAF9F6]/95 backdrop-blur-xl border-t border-[#E5E1D8] shadow-[0_-6px_25px_rgba(17,24,39,0.06)] z-[9999] md:hidden px-2 pb-safe">
        <div className="h-16 flex items-center justify-around relative">
          <Link
            to="/"
            className="flex-1 flex flex-col items-center justify-center h-full relative group no-underline"
            onClick={() => setIsSearchOpen(false)}
          >
            <div className={`p-1 transition-colors ${isActive('/') ? 'text-[#1E50A2]' : 'text-[#64748B]'}`}>
              <Home size={20} strokeWidth={1.8} />
            </div>
            <span
              className={`text-[9px] tracking-wider uppercase mt-0.5 ${
                isActive('/') ? 'text-[#1E50A2] font-bold' : 'text-[#64748B] font-medium'
              }`}
            >
              Home
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex-1 flex flex-col items-center justify-center h-full relative group border-none bg-transparent cursor-pointer"
          >
            <div className={`p-1 transition-colors ${isSearchOpen ? 'text-[#1E50A2]' : 'text-[#64748B]'}`}>
              <Search size={20} strokeWidth={1.8} />
            </div>
            <span
              className={`text-[9px] tracking-wider uppercase mt-0.5 ${
                isSearchOpen ? 'text-[#1E50A2] font-bold' : 'text-[#64748B] font-medium'
              }`}
            >
              Search
            </span>
          </button>

          <Link
            to="/wishlist"
            className="flex-1 flex flex-col items-center justify-center h-full relative group no-underline"
            onClick={() => setIsSearchOpen(false)}
          >
            <div className={`relative p-1 transition-colors ${isActive('/wishlist') ? 'text-[#1E50A2]' : 'text-[#64748B]'}`}>
              <Heart size={20} strokeWidth={1.8} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-1.5 text-[8px] font-bold text-white w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span
              className={`text-[9px] tracking-wider uppercase mt-0.5 ${
                isActive('/wishlist') ? 'text-[#1E50A2] font-bold' : 'text-[#64748B] font-medium'
              }`}
            >
              Wishlist
            </span>
          </Link>

          <Link
            to="/cart"
            className="flex-1 flex flex-col items-center justify-center h-full relative group no-underline"
            onClick={() => setIsSearchOpen(false)}
          >
            <div className={`relative p-1 transition-colors ${isActive('/cart') ? 'text-[#1E50A2]' : 'text-[#64748B]'}`}>
              <ShoppingBag size={20} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1.5 text-[8px] font-bold text-white w-4 h-4 bg-[#1E50A2] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span
              className={`text-[9px] tracking-wider uppercase mt-0.5 ${
                isActive('/cart') ? 'text-[#1E50A2] font-bold' : 'text-[#64748B] font-medium'
              }`}
            >
              Cart
            </span>
          </Link>

          <Link
            to="/profile"
            className="flex-1 flex flex-col items-center justify-center h-full relative group no-underline"
            onClick={() => setIsSearchOpen(false)}
          >
            <div className={`p-1 transition-colors ${isActive('/profile') ? 'text-[#1E50A2]' : 'text-[#64748B]'}`}>
              <User size={20} strokeWidth={1.8} />
            </div>
            <span
              className={`text-[9px] tracking-wider uppercase mt-0.5 ${
                isActive('/profile') ? 'text-[#1E50A2] font-bold' : 'text-[#64748B] font-medium'
              }`}
            >
              Account
            </span>
          </Link>
        </div>
      </div>

      {/* Light Editorial Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-[#FAF9F6] z-[10001] md:hidden p-6 flex flex-col overflow-y-auto text-[#111827]">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#1E50A2]">
              Search Formulations
            </span>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="w-10 h-10 rounded-full bg-white border border-[#E5E1D8] flex items-center justify-center text-[#111827] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative w-full mb-6">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search molecular formulas, vitamins..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#DCE5F2] focus:border-[#1E50A2] p-4 pl-12 rounded-full outline-none transition-all text-sm text-[#111827] placeholder:text-[#94A3B8]"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1E50A2]">
              {isSearching ? (
                <div className="w-4 h-4 border-2 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
              ) : (
                <Search size={16} />
              )}
            </div>
          </div>

          {searchQuery.length === 0 && (
            <div className="mb-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B] mb-3">
                Popular Searches
              </h4>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="text-xs font-medium px-4 py-2 bg-white border border-[#DCE5F2] text-[#1E50A2] rounded-full hover:bg-[#EBF2FC] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex-1">
            {searchResults.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1E50A2] mb-1">
                  Results ({searchResults.length})
                </h4>
                {searchResults.map((product) => {
                  const itemImageUrl = product.image_url
                    ? product.image_url.startsWith('http')
                      ? product.image_url
                      : `${API_BASE_URL}admin/${product.image_url}`
                    : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';

                  return (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-4 p-3.5 bg-white border border-[#E5E1D8] rounded-2xl no-underline"
                    >
                      <div className="w-12 h-12 bg-[#F2F6FB] rounded-xl p-1.5 shrink-0 flex items-center justify-center">
                        <img src={itemImageUrl} alt={product.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[#1E50A2]">
                          {product.category || 'Longevity'}
                        </span>
                        <h4 className="text-xs font-semibold text-[#111827] truncate mt-0.5">
                          {product.name}
                        </h4>
                        <p className="text-[#1E50A2] font-bold text-xs mt-1">
                          ₹{parseFloat(product.price).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              searchQuery.trim().length > 1 &&
              !isSearching && (
                <div className="py-16 text-center text-[#64748B]">
                  <p className="text-sm font-semibold">No results match &ldquo;{searchQuery}&rdquo;</p>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MobileBottomNav;
