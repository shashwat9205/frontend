import { API_BASE_URL } from '../config';
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { getProductPricing } from '../utils/pricing';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ShieldCheck,
  Truck,
  Lock,
  FlaskConical,
  Leaf,
  ShoppingCart,
  CheckCircle2,
} from 'lucide-react';

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}api/products.php?slug=${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setProduct(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
        <div className="w-10 h-10 border-3 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F6] text-center px-6 gap-4">
        <h2 className="text-2xl font-semibold text-[#111827]">
          Formulation Not Found
        </h2>
        <Link
          to="/shop"
          className="px-7 py-3 rounded-full bg-[#1E50A2] text-white text-xs font-semibold uppercase tracking-wider no-underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const allImages = [
    product.image_url,
    product.image_url2,
    product.image_url3,
    product.image_url4,
    product.image_url5,
  ].filter((url) => url && url.trim() !== '');

  const formatImageUrl = (url) => {
    if (!url) {
      return 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';
    }
    return url.startsWith('http') ? url : `${API_BASE_URL}admin/${url}`;
  };

  const isOutOfStock = parseInt(product.stock_quantity || product.stock, 10) <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = () => {
    const success = toggleWishlist(product);
    if (!success) {
      navigate('/login');
    }
  };

  const wishlisted = isInWishlist(product.id);
  const { sellingPrice, mrp, hasDiscount, discountPercent } =
    getProductPricing(product);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-10 pb-24 text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Breadcrumbs */}
        <div className="mb-8 text-xs font-medium text-[#64748B] flex items-center flex-wrap gap-2">
          <Link to="/" className="hover:text-[#1E50A2] transition-colors no-underline">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#1E50A2] transition-colors no-underline">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#111827] font-semibold truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Clean Full-Bleed Image Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div
              onClick={() => setIsModalOpen(true)}
              className="relative aspect-square rounded-3xl bg-white border border-[#DCE5F2] overflow-hidden cursor-zoom-in group shadow-2xs"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={formatImageUrl(allImages[activeImageIndex])}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    isOutOfStock ? 'grayscale opacity-45' : ''
                  }`}
                />
              </AnimatePresence>

              <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xs text-[#4B5563] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={16} />
              </div>
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-2xl bg-white border-2 overflow-hidden transition-all shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#1E50A2] ring-2 ring-[#1E50A2]/15'
                        : 'border-[#DCE5F2] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={formatImageUrl(img)}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Airy Clinical Product Details */}
          <div className="lg:col-span-7 lg:sticky lg:top-32 space-y-6">
            <div className="space-y-3 border-b border-[#E5E1D8] pb-6">
              <p className="text-[#1E50A2] font-bold uppercase tracking-[0.22em] text-[10px]">
                {product.category || 'Longevity Formulation'}
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827] leading-snug">
                {product.name}
              </h1>

              <div className="flex items-center flex-wrap gap-3 pt-1">
                <span className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                  ₹{sellingPrice.toLocaleString('en-IN')}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-base sm:text-lg text-[#94A3B8] line-through">
                      ₹{mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="bg-[#EBF2FC] text-[#1E50A2] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      Save {discountPercent}%
                    </span>
                  </>
                )}
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                  Free Shipping
                </span>
              </div>
            </div>

            {/* Qty + Actions */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between bg-white px-5 py-3.5 rounded-2xl border border-[#DCE5F2]">
                <div className="flex items-center gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Quantity
                  </span>
                  <div className="flex items-center bg-[#F8FAFC] rounded-full p-1 border border-[#DCE5F2]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-[#4B5563] hover:text-[#1E50A2] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span className="w-8 text-center font-bold text-[#111827] text-xs">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#4B5563] hover:text-[#1E50A2] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {isOutOfStock ? (
                  <span className="text-rose-700 font-semibold uppercase tracking-wider text-[10px] bg-rose-50 border border-rose-200 px-3.5 py-1.5 rounded-full">
                    Sold Out
                  </span>
                ) : (
                  <span className="text-emerald-700 font-semibold uppercase tracking-wider text-[10px] bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                    In Stock
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-4 px-8 rounded-full font-semibold uppercase tracking-[0.18em] text-xs transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
                    isOutOfStock
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : added
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-[#1E50A2] hover:bg-[#163C7D] text-white shadow-md shadow-[#1E50A2]/20'
                  }`}
                >
                  {isOutOfStock ? (
                    <span>Currently Unavailable</span>
                  ) : added ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWishlist}
                  className={`sm:w-auto px-6 py-4 rounded-full font-semibold uppercase tracking-[0.16em] text-xs transition-all border flex items-center justify-center gap-2 cursor-pointer ${
                    wishlisted
                      ? 'border-[#1E50A2] text-[#1E50A2] bg-[#EBF2FC]'
                      : 'border-[#DCE5F2] bg-white text-[#4B5563] hover:border-[#1E50A2] hover:text-[#1E50A2]'
                  }`}
                >
                  <Heart size={15} className={wishlisted ? 'fill-current' : ''} />
                  <span>{wishlisted ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>

            {/* Clean Trust Trio */}
            <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#E5E1D8] text-center">
              <div className="space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#1E50A2] mx-auto" />
                <p className="text-[11px] font-semibold text-[#111827]">
                  100% Authentic
                </p>
              </div>
              <div className="space-y-1.5 border-x border-[#E5E1D8]">
                <Truck className="w-5 h-5 text-[#1E50A2] mx-auto" />
                <p className="text-[11px] font-semibold text-[#111827]">
                  Fast Dispatch
                </p>
              </div>
              <div className="space-y-1.5">
                <Lock className="w-5 h-5 text-[#1E50A2] mx-auto" />
                <p className="text-[11px] font-semibold text-[#111827]">
                  Secure Payment
                </p>
              </div>
            </div>

            {/* Product Details & Directions */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E50A2]">
                  Product Details &amp; Directions
                </h2>
                {product.description && product.description.length > 160 && (
                  <button
                    type="button"
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E50A2] hover:underline cursor-pointer"
                  >
                    <span>{isDescriptionExpanded ? 'Show Less' : 'Read Full'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isDescriptionExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#DCE5F2]">
                <div
                  className={`whitespace-pre-line leading-relaxed text-[#4B5563] text-sm ${
                    !isDescriptionExpanded && product.description?.length > 160
                      ? 'line-clamp-4'
                      : ''
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: product.description
                      ? product.description.includes('<p>') ||
                        product.description.includes('<br>') ||
                        product.description.includes('<ul>')
                        ? product.description
                        : product.description.replace(/\n/g, '<br/>')
                      : 'Precision-dosed formulation built for cellular longevity and bioavailability.',
                  }}
                />
              </div>
            </div>

            {/* Purity Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="flex items-center gap-3.5 p-4 bg-white rounded-2xl border border-[#DCE5F2]">
                <div className="w-10 h-10 rounded-full bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center shrink-0">
                  <Leaf size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">Clean Formulation</p>
                  <p className="text-[11px] text-[#64748B]">100% Vegetarian</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 p-4 bg-white rounded-2xl border border-[#DCE5F2]">
                <div className="w-10 h-10 rounded-full bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center shrink-0">
                  <FlaskConical size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">HPLC Verified</p>
                  <p className="text-[11px] text-[#64748B]">Third-Party Tested</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-[#0B172B]/92 backdrop-blur-xl flex items-center justify-center p-6 md:p-16"
            onClick={() => setIsModalOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-8 right-8 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X size={28} />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative max-w-4xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex(
                      (activeImageIndex - 1 + allImages.length) % allImages.length
                    )
                  }
                  className="absolute left-0 text-white/60 hover:text-white transition-colors p-4 cursor-pointer"
                >
                  <ChevronLeft size={36} />
                </button>
              )}

              <img
                src={formatImageUrl(allImages[activeImageIndex])}
                alt={product.name}
                className="max-w-full max-h-full object-contain rounded-2xl"
              />

              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex((activeImageIndex + 1) % allImages.length)
                  }
                  className="absolute right-0 text-white/60 hover:text-white transition-colors p-4 cursor-pointer"
                >
                  <ChevronRight size={36} />
                </button>
              )}
            </motion.div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5">
              {allImages.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    activeImageIndex === idx ? 'bg-white w-7' : 'bg-white/30 w-2'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
