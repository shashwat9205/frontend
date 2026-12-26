// src/components/CategoryShowcase.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { API_BASE_URL } from '../config';
import catEnergy from '../assets/generated/cat-energy.jpg';
import catSleep from '../assets/generated/cat-sleep.jpg';
import catSkin from '../assets/generated/cat-skin.jpg';
import catMetabolic from '../assets/generated/cat-metabolic.jpg';
import heroFlatlay from '../assets/generated/hero-flatlay.jpg';

const CATEGORY_COPY = {
  energy: {
    tagline: 'Sustained mitochondrial ATP and cellular energy without crashes.',
    badge: 'Daily Energy Ritual',
    image: catEnergy,
    objectPos: 'object-top',
  },
  sleep: {
    tagline: 'Calm evening recovery & chelated magnesium relaxation.',
    badge: 'Nighttime Restoration',
    image: catSleep,
    objectPos: 'object-center',
  },
  longevity: {
    tagline: 'Comprehensive cellular protection across all biological pathways.',
    badge: 'Complete Longevity Stack',
    image: heroFlatlay,
    objectPos: 'object-center',
  },
  'metabolic health': {
    tagline: 'Endothelial circulation, lipid signalling & metabolic balance.',
    badge: 'Vascular & Metabolic Care',
    image: catMetabolic,
    objectPos: 'object-center',
  },
  skin: {
    tagline: 'Collagen cofactors, astaxanthin & cellular photoprotection.',
    badge: 'Skin Radiance Protocol',
    image: catSkin,
    objectPos: 'object-top',
  },
};

const CategoryShowcase = () => {
  const [categories, setCategories] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_BASE_URL + 'api/categories.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success' && Array.isArray(data.data)) {
          setCategories(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching categories:', err);
        setLoading(false);
      });
  }, []);

  if (loading || categories.length === 0) return null;

  const safeIdx = activeIdx % categories.length;
  const activeCat = categories[safeIdx];
  const catKey = String(activeCat?.name || '').trim().toLowerCase();
  const meta = CATEGORY_COPY[catKey] || {
    tagline: 'Clinically studied formulations tailored to your targeted health goals.',
    badge: 'Focused Longevity Category',
    image: heroFlatlay,
    objectPos: 'object-center',
  };

  const catImageUrl = activeCat.image_url
    ? activeCat.image_url.startsWith('http')
      ? activeCat.image_url
      : `${API_BASE_URL}admin/${activeCat.image_url}`
    : 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800';

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % categories.length);
  };

  return (
    <section className="pt-14 sm:pt-20 bg-[#FAF9F6] border-b border-[#E5E1D8]">
      {/* Category Quick Pills Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2]">
            Shop By Category
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Choose Your Health Focus
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => {
            const isCurrent = idx === safeIdx;
            return (
              <button
                key={cat.id || cat.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                  isCurrent
                    ? 'bg-[#1E50A2] border-[#1E50A2] text-white shadow-xs'
                    : 'bg-white border-[#DCE5F2] text-[#4B5563] hover:border-[#1E50A2]/40 hover:text-[#1E50A2]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* FULL-BLEED EDGE-TO-EDGE 50/50 SPLIT SHOWCASE (No L/R margins) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-t border-[#DCE5F2] bg-white">
        {/* LEFT 50%: Clean Airy Category Stack Carousel */}
        <div className="lg:col-span-6 bg-[#F4F7FC] py-12 sm:py-16 lg:py-20 px-6 sm:px-12 lg:px-16 xl:px-24 flex flex-col justify-between relative min-h-[460px] sm:min-h-[560px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1E50A2]">
              {meta.badge}
            </span>
            <span className="text-xs font-semibold text-[#94A3B8]">
              0{safeIdx + 1} / 0{categories.length}
            </span>
          </div>

          {/* Product / Category Icon Centerpiece with Left & Right Arrows */}
          <div className="relative flex items-center justify-center my-8">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous category"
              className="w-11 h-11 rounded-full bg-white border border-[#DCE5F2] text-[#111827] hover:bg-[#1E50A2] hover:text-white hover:border-[#1E50A2] flex items-center justify-center transition-all shadow-xs cursor-pointer z-10 shrink-0"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex-1 flex items-center justify-center px-6 h-[220px] sm:h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCat.id || activeCat.name}
                  initial={{ opacity: 0, scale: 0.94, x: 16 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.94, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img
                    src={catImageUrl}
                    alt={activeCat.name}
                    onError={(e) => {
                      e.target.src =
                        'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800';
                    }}
                    className="max-h-full max-w-full object-contain drop-shadow-md rounded-2xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next category"
              className="w-11 h-11 rounded-full bg-white border border-[#DCE5F2] text-[#111827] hover:bg-[#1E50A2] hover:text-white hover:border-[#1E50A2] flex items-center justify-center transition-all shadow-xs cursor-pointer z-10 shrink-0"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Bottom Category Info + Dots */}
          <div className="text-center space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
                  {activeCat.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] max-w-md mx-auto leading-relaxed">
                  {meta.tagline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 pt-3">
              {categories.map((cat, idx) => (
                <button
                  key={cat.id || idx}
                  type="button"
                  aria-label={`Select ${cat.name}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIdx ? 'w-6 bg-[#1E50A2]' : 'w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 50%: Full-Bleed Editorial Lifestyle Feature Panel */}
        <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[560px] overflow-hidden group bg-[#0D1E3B]">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeCat.id || activeCat.name}
              src={meta.image}
              alt={`${activeCat.name} daily routine`}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 w-full h-full object-cover ${meta.objectPos || 'object-center'} group-hover:scale-103 transition-transform duration-1000 ease-out`}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E3B]/82 via-[#0D1E3B]/20 to-transparent pointer-events-none" />

          <div className="absolute bottom-8 sm:bottom-12 left-8 sm:left-12 lg:left-14 right-8 sm:right-12 text-white space-y-3.5">
            <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1 rounded-full">
              {activeCat.name} Formulas
            </span>
            <h3 className="text-3xl sm:text-4xl font-semibold leading-tight text-white">
              Complete Routine for {activeCat.name}
            </h3>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to={`/shop?category=${encodeURIComponent(activeCat.name)}`}
                className="bg-white hover:bg-[#EBF2FC] text-[#111827] hover:text-[#1E50A2] px-7 py-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors no-underline shadow-lg"
              >
                <span>Shop {activeCat.name}</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/shop"
                className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white px-7 py-3.5 rounded-full text-xs font-semibold inline-flex items-center transition-colors no-underline"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
