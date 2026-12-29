import { API_BASE_URL } from '../config';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, X as XIcon, ShoppingCart, ArrowRight } from 'lucide-react';

const Wishlist = () => {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('customer_user') || 'null');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    toggleWishlist(product);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-14 pb-24 text-[#111827]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2]">
              Saved Protocols
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Your Wishlist
            </h1>
            <p className="text-[#525E70] text-sm">
              Formulations bookmarked for your daily routine.
            </p>
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#64748B]">
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-[#DCE5F2] shadow-2xs">
            <div className="w-20 h-20 bg-[#EBF2FC] rounded-full flex items-center justify-center mx-auto mb-6 text-[#1E50A2]">
              <Heart size={36} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-semibold text-[#111827] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-[#64748B] text-sm mb-8 max-w-sm mx-auto">
              Save any formulation while browsing to compare and add to your cart later.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#1E50A2] hover:bg-[#163C7D] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-colors no-underline shadow-sm"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => {
              const imgUrl = item.image_url
                ? item.image_url.startsWith('http')
                  ? item.image_url
                  : item.image_url.startsWith('admin/')
                  ? `${API_BASE_URL}${item.image_url}`
                  : `${API_BASE_URL}admin/${item.image_url}`
                : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';

              return (
                <div
                  key={item.wishlist_id || item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#DCE5F2] hover:border-[#1E50A2]/40 shadow-2xs group relative flex flex-col justify-between transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-3.5 right-3.5 z-10 w-8 h-8 bg-white/95 rounded-full flex items-center justify-center text-[#64748B] hover:text-rose-600 shadow-xs transition-all cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <XIcon size={15} />
                  </button>

                  <Link
                    to={`/product/${item.slug}`}
                    className="block aspect-[4/3.6] w-full bg-[#F2F6FB] overflow-hidden relative"
                  >
                    <img
                      src={imgUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <Link to={`/product/${item.slug}`} className="no-underline">
                        <h3 className="font-semibold text-base text-[#111827] leading-snug group-hover:text-[#1E50A2] transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-[#1E50A2] font-bold text-base">
                        ₹{parseFloat(item.price).toLocaleString('en-IN')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="w-full bg-[#1E50A2] hover:bg-[#163C7D] text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingCart size={14} />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
