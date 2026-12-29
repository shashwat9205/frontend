import { API_BASE_URL } from '../config';
import { useState } from 'react';
import { Heart, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { getProductPricing } from '../utils/pricing';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(false);

  const { sellingPrice, mrp, hasDiscount, discountPercent } =
    getProductPricing(product);

  const imageUrl = product.image_url
    ? product.image_url.startsWith('http')
      ? product.image_url
      : `${API_BASE_URL}admin/${product.image_url}`
    : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';

  const isOutOfStock = parseInt(product.stock, 10) <= 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    const success = toggleWishlist(product);
    if (!success) {
      navigate('/login');
    }
  };

  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white border border-[#E5E1D8] hover:border-[#1E50A2]/40 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-[#1E50A2]/8 min-w-0">
      {/* Full-Bleed Edge-to-Edge Product Image */}
      <Link to={`/product/${product.slug}`} className="relative aspect-[4/3.8] w-full bg-[#F2F6FB] overflow-hidden block">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.target.src =
              'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';
          }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            isOutOfStock ? 'grayscale opacity-45' : ''
          }`}
        />

        {/* Discount / Out of Stock Pill */}
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
          {isOutOfStock ? (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/95 text-rose-600 border border-rose-200 shadow-2xs">
              Sold Out
            </span>
          ) : hasDiscount ? (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#1E50A2] text-white shadow-2xs">
              {discountPercent}% OFF
            </span>
          ) : null}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute top-3.5 right-3.5 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer ${
            wishlisted
              ? 'bg-[#1E50A2] text-white'
              : 'bg-white/90 text-[#64748B] hover:text-[#1E50A2] hover:bg-white sm:opacity-0 sm:group-hover:opacity-100'
          }`}
        >
          <Heart size={14} className={wishlisted ? 'fill-current' : ''} />
        </button>
      </Link>

      {/* Clean Padded Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-[#1E50A2] font-semibold uppercase tracking-[0.18em] text-[9px] truncate">
            {product.category || 'Longevity Formula'}
          </p>
          <Link to={`/product/${product.slug}`} className="no-underline block">
            <h3 className="text-sm sm:text-base font-semibold text-[#111827] group-hover:text-[#1E50A2] transition-colors leading-snug line-clamp-2 min-h-[2.4rem]">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="pt-3 border-t border-[#F0EDE6] flex items-center justify-between gap-2">
          <div className="flex items-baseline flex-wrap gap-1.5">
            <span className="text-sm sm:text-base font-bold text-[#111827]">
              ₹{sellingPrice.toLocaleString('en-IN')}
            </span>
            {hasDiscount && (
              <span className="text-[11px] text-[#94A3B8] line-through">
                ₹{mrp.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            className={`px-3.5 sm:px-4 py-2 rounded-full font-semibold uppercase tracking-wider text-[10px] transition-all inline-flex items-center gap-1.5 cursor-pointer shrink-0 ${
              isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1E50A2] hover:bg-[#163C7D] text-white shadow-2xs'
            }`}
          >
            {justAdded ? (
              <>
                <CheckCircle2 size={13} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart size={13} />
                <span>{isOutOfStock ? 'Sold Out' : 'Add'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
