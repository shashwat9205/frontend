// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../config';
import { FaInstagram, FaQuoteLeft, FaBookOpen } from 'react-icons/fa';
import {
  Sparkles,
  ArrowRight,
  FileText,
  Calendar,
  ChevronRight,
  TrendingUp,
  ShoppingCart,
  Stethoscope,
  Award,
  CheckCircle2,
  Users,
  ArrowUpRight,
  ShieldCheck,
  Plus,
  Minus,
} from 'lucide-react';
import Hero from '../components/Hero';
import PurityClinicalTrio from '../components/PurityClinicalTrio';
import CategoryShowcase from '../components/CategoryShowcase';
import CellularProtocolShowcase from '../components/CellularProtocolShowcase';
import OrbitalFormulaShowcase from '../components/OrbitalFormulaShowcase';
// import CylinderCarousel from '../components/CylinderCarousel';
import AppDownloadSection from '../components/AppDownloadSection';
import drUrvi from '../assets/doctors/dr-urvi.jpeg';
import drManisha from '../assets/doctors/dr-manisha.jpeg';
import mrChaman from '../assets/doctors/mr-chaman.jpeg';
import { useCart } from '../context/CartContext';
import { getProductPricing } from '../utils/pricing';

const Home = () => {
  const { addToCart } = useCart();
  const [activeFaq, setActiveFaq] = useState(0);
  const [heroProduct, setHeroProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    fetch(API_BASE_URL + 'api/products.php')
      .then((res) => res.json())
      .then((json) => {
        if (json.status === 'success' && Array.isArray(json.data)) {
          setAllProducts(json.data);
          const foundHero = json.data.find(
            (p) => p.is_hero === 1 || p.is_hero === '1'
          );
          if (foundHero) {
            setHeroProduct(foundHero);
          }
        }
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, []);

  const revealVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const publications = [
    {
      journal: 'Journal of Dietary Supplements & Dermatology • 2021',
      title:
        'Astaxanthin Supplementation for Skin Moisture, Elasticity & Cellular Defence: Systematic Review & Meta-Analysis',
      summary:
        'Human clinical meta-analysis investigating Haematococcus pluvialis astaxanthin supplementation, demonstrating statistically significant improvements in skin hydration and cellular elasticity versus placebo.',
      authors: 'Zhou X., Cao Q., Orfila C.',
    },
    {
      journal: 'European Journal of Clinical Nutrition • 2024',
      title:
        'Comparative Plasma & Leukocyte Absorption of Liposomal Vitamin C vs Standard Ascorbic Acid: Crossover Trial',
      summary:
        'Randomised, double-blind human crossover trial (n=27) confirming superior plasma levels and leukocyte cellular uptake from lipid-encapsulated Vitamin C delivery.',
      authors: 'Davis J.L., Paris H.L., Beals J.W.',
    },
  ];

  const handleQuickAdd = (product) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="bg-[#F7F5F0] min-h-screen text-[#111827] overflow-x-clip selection:bg-[#1E50A2] selection:text-white">
      {/* 1. EDITORIAL HERO + 4 CLINICAL PATHWAYS */}
      <Hero />

      {/* 1.5 PURITY-INSPIRED FLOATING FEATURE TRIO */}
      <PurityClinicalTrio />

      {/* 2. FEATURED HERO FORMULA SHOWCASE — AIRY EDITORIAL SPLIT */}
      {heroProduct && (
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={revealVariants}
          className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#EAE6DD]"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* LEFT: Pure Uncluttered Studio Photo */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/4.2] bg-[#F2F5FA] shadow-[0_24px_60px_-20px_rgba(17,24,39,0.12)] group">
                  <img
                    src={
                      heroProduct.image_url
                        ? heroProduct.image_url.startsWith('http')
                          ? heroProduct.image_url
                          : `${API_BASE_URL}admin/${heroProduct.image_url}`
                        : 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600'
                    }
                    alt={heroProduct.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>

              {/* RIGHT: Airy Editorial Copy & Quiet Actions */}
              <div className="lg:col-span-7 space-y-6 lg:pl-4">
                <div className="space-y-3">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#1E50A2]">
                    Flagship Formula
                  </span>

                  <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-serif font-normal text-[#111827] tracking-tight leading-[1.14]">
                    {heroProduct.name}
                  </h2>
                </div>

                <p className="text-sm sm:text-[15px] text-[#525E70] leading-[1.75] max-w-lg line-clamp-3">
                  {heroProduct.description}
                </p>

                <p className="text-xs font-medium tracking-wide text-[#64748B] pt-1">
                  Chelated Complex &nbsp;·&nbsp; Muscle &amp; Bone Support &nbsp;·&nbsp; Third-Party HPLC Tested
                </p>

                {(() => {
                  const { sellingPrice, mrp, hasDiscount } =
                    getProductPricing(heroProduct);
                  const isAdded = addedId === heroProduct.id;
                  return (
                    <div className="pt-4 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-6">
                      <div className="flex items-baseline gap-3">
                        <span className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                          ₹
                          {sellingPrice.toLocaleString('en-IN', {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                        {hasDiscount && (
                          <span className="text-sm text-[#94A3B8] line-through">
                            ₹
                            {mrp.toLocaleString('en-IN', {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-5">
                        <button
                          type="button"
                          disabled={Number(heroProduct.stock) <= 0}
                          onClick={() => handleQuickAdd(heroProduct)}
                          className="bg-[#1E50A2] hover:bg-[#163C7D] disabled:opacity-50 text-white px-7 py-3.5 rounded-full font-semibold uppercase tracking-[0.18em] text-[10px] shadow-sm shadow-[#1E50A2]/15 transition-all inline-flex items-center gap-2 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <CheckCircle2 size={14} />
                              <span>Added</span>
                            </>
                          ) : Number(heroProduct.stock) > 0 ? (
                            <>
                              <ShoppingCart size={14} />
                              <span>Add to Cart</span>
                            </>
                          ) : (
                            <span>Sold Out</span>
                          )}
                        </button>

                        <Link
                          to={`/product/${heroProduct.slug}`}
                          className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111827] hover:text-[#1E50A2] transition-colors inline-flex items-center gap-1.5 no-underline py-2"
                        >
                          <span>Explore Formula</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* 3. SHOP BY CATEGORY (DYNAMIC LIGHT RAIL) */}
      <CategoryShowcase />

      {/* 3.5 SCROLL-SYNCED STICKY PROTOCOL SHOWCASE (layr.in inspired) */}
      <CellularProtocolShowcase />

      {/* 4. ORBITAL FORMULA SHOWCASE (Gabit-inspired interactive radial arc) */}
      <OrbitalFormulaShowcase />

      {/* 6. 3D VIDEO PROTOCOL CAROUSEL (COMMENTED PER REQUEST) */}
      {/* <CylinderCarousel /> */}

      {/* 7. EXPLORE FORMULATIONS GRID */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
                <span className="w-6 h-[1px] bg-[#1E50A2]" />
                <span>Curated Formulas</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111827] tracking-tight">
                Explore Daily Essentials
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-[#1E50A2] hover:text-[#163C7D] font-semibold text-xs uppercase tracking-[0.18em] inline-flex items-center gap-1.5 group no-underline"
            >
              <span>See All Products</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {allProducts.slice(0, 3).map((product, idx) => {
              const { sellingPrice, mrp, hasDiscount, discountPercent } =
                getProductPricing(product);
              const imageUrl = product.image_url
                ? product.image_url.startsWith('http')
                  ? product.image_url
                  : `${API_BASE_URL}admin/${product.image_url}`
                : 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';
              const isOutOfStock = parseInt(product.stock, 10) <= 0;
              const isAdded = addedId === product.id;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#FAF9F6] border border-[#E5E1D8] hover:border-[#1E50A2]/40 rounded-3xl overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:shadow-[#1E50A2]/5 transition-all duration-500"
                >
                  <Link to={`/product/${product.slug}`} className="block no-underline">
                    <div className="aspect-[4/3.6] w-full bg-[#F2F6FB] relative overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.target.src =
                            'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      {hasDiscount && (
                        <span className="absolute top-3.5 left-3.5 text-[9px] font-bold uppercase tracking-wider bg-[#1E50A2] text-white px-2.5 py-1 rounded-full">
                          {discountPercent}% OFF
                        </span>
                      )}
                      {isOutOfStock && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                          <span className="text-[10px] font-bold uppercase tracking-widest bg-rose-50 text-rose-700 px-3 py-1 rounded-full border border-rose-200">
                            Sold Out
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[#1E50A2] font-semibold uppercase tracking-[0.2em] text-[9px] mb-1.5">
                        {product.category || 'Longevity Stack'}
                      </p>

                      <Link to={`/product/${product.slug}`} className="no-underline">
                        <h3 className="text-lg font-semibold text-[#111827] group-hover:text-[#1E50A2] transition-colors leading-snug line-clamp-2 mb-2">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-4 mt-2 border-t border-[#E5E1D8] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-base font-bold text-[#111827]">
                          ₹{sellingPrice.toLocaleString('en-IN')}
                        </span>
                        {hasDiscount && (
                          <span className="ml-2 text-xs text-[#94A3B8] line-through">
                            ₹{mrp.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => !isOutOfStock && handleQuickAdd(product)}
                        disabled={isOutOfStock}
                        className={`px-5 py-2.5 rounded-full font-semibold uppercase tracking-wider text-[10px] transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                          isOutOfStock
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#1E50A2] hover:bg-[#163C7D] text-white shadow-xs'
                        }`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        {isOutOfStock ? 'Sold Out' : isAdded ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PERSONALIZED LONGEVITY QUIZ CTA (FULL-BLEED SAPPHIRE BAND) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={revealVariants}
        className="relative overflow-hidden bg-gradient-to-r from-[#0E254D] via-[#163D80] to-[#1E50A2] text-white py-16 sm:py-24"
      >
        <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[#B89047]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-2xl space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#F2D184]">
              <Sparkles className="w-3.5 h-3.5" /> Personalized Assessment
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white tracking-tight leading-tight">
              Find Your Right Daily Protocol
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Answer a few quick questions about your energy, sleep, recovery, and health goals. We&apos;ll recommend targeted Biohacker&apos;s Fuel formulations built around your routine.
            </p>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-3 shrink-0">
            <Link
              to="/quiz"
              className="bg-white hover:bg-[#EBF2FC] text-[#1E50A2] px-10 py-4 rounded-full font-bold uppercase tracking-[0.18em] text-xs transition-all inline-flex items-center justify-center gap-2.5 no-underline shadow-xl shadow-black/20"
            >
              <span>Take a Quiz</span>
              <ArrowRight size={15} />
            </Link>
            <span className="text-[11px] font-medium text-white/75 tracking-wide">
              Under 2 minutes · Doctor-aligned matches
            </span>
          </div>
        </div>
      </motion.section>

      {/* 8. CLINICAL TRIALS & STUDIES */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={revealVariants}
        className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 sm:mb-14 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
              <FaBookOpen className="w-3 h-3" /> Evidence Repository
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111827] tracking-tight">
              Published Clinical Studies
            </h2>
          </div>
          <Link
            to="/science"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1E50A2] bg-white border border-[#DCE5F2] px-6 py-3.5 rounded-full hover:bg-[#1E50A2] hover:text-white transition-all duration-300 no-underline shadow-2xs"
          >
            <span>Open Science Hub</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {publications.map((paper, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E5E1D8] hover:border-[#1E50A2]/35 rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 shadow-2xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#1E50A2] uppercase">
                    {paper.journal}
                  </span>
                  <span className="text-[9px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
                    Peer Reviewed
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold text-[#111827] leading-snug">
                  {paper.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {paper.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#F0EDE6] mt-6 flex justify-between items-center text-xs">
                <div>
                  <span className="text-[#94A3B8] text-[9px] uppercase tracking-wider block">
                    Investigators
                  </span>
                  <span className="text-[#111827] font-semibold mt-0.5 block">
                    {paper.authors}
                  </span>
                </div>
                <Link
                  to="/science"
                  className="inline-flex items-center gap-1.5 text-[#1E50A2] font-semibold uppercase tracking-wider text-[10px] hover:underline no-underline"
                >
                  Read Brief <FileText size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 9. CLINICAL ADVISORY BOARD */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={revealVariants}
        className="py-16 sm:py-24 bg-white border-y border-[#E5E1D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
              <Calendar className="w-3.5 h-3.5" /> Advisory Board
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111827] tracking-tight">
              Doctors &amp; Longevity Advisors
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Every protocol is guided by board-certified physicians and performance specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: 'Dr. Urvi Panchal',
                role: 'Longevity Expert • MD (Dermatology), MBBS',
                bio: 'MD (Dermatology) & MBBS specialist focusing on cellular skin longevity, photoprotection, and evidence-led preventive nutrition.',
                img: drUrvi,
              },
              {
                name: 'Dr. Manisha',
                role: 'Aesthetic Wellness Specialist',
                bio: 'Aesthetic wellness practitioner guiding collagen support, cellular antioxidant protocols, and holistic healthy-ageing routines.',
                img: drManisha,
                imgPosition: 'object-[50%_24%]',
              },
              {
                name: 'Mr. Chaman Yadav',
                role: 'Fitness & Performance Specialist',
                bio: 'Performance and fitness specialist advising on strength conditioning, neuromuscular recovery, and active longevity regimens.',
                img: mrChaman,
              },
            ].map((doc, idx) => (
              <div
                key={idx}
                className="bg-[#FAF9F6] border border-[#E5E1D8] rounded-3xl overflow-hidden group hover:border-[#1E50A2]/40 transition-all duration-300"
              >
                <div className="aspect-square bg-[#EEF3FA] overflow-hidden border-b border-[#E5E1D8]">
                  <img
                    src={doc.img}
                    alt={doc.name}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      doc.imgPosition || 'object-top'
                    } group-hover:scale-105 transition-transform duration-700`}
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-2">
                  <span className="text-[#1E50A2] font-semibold tracking-[0.16em] text-[9.5px] uppercase block">
                    {doc.role}
                  </span>
                  <h3 className="text-xl font-serif font-semibold text-[#111827]">
                    {doc.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {doc.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 10. PRACTITIONER NETWORK PORTAL (CENTERED BALANCED EDITORIAL LAYOUT) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={revealVariants}
        className="py-20 sm:py-28 bg-white border-y border-[#E5E1D8]"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
          {/* Centered Header + Dual CTAs */}
          <div className="text-center max-w-3xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
              <Stethoscope className="w-3.5 h-3.5" /> Healthcare Practitioner Network
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#111827] tracking-tight leading-[1.12]">
              Empower Your Clinic With{' '}
              <span className="text-[#1E50A2]">Precision Longevity</span>
            </h2>

            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl mx-auto">
              Partner with Biohacker&apos;s Fuel to prescribe lab-verified longevity formulas through a dedicated clinic portal with seamless patient ordering.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/doctor/join"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1E50A2] hover:bg-[#163C7D] text-white font-semibold text-[11px] uppercase tracking-[0.18em] transition-all shadow-sm shadow-[#1E50A2]/15 no-underline"
              >
                <span>Apply to Join Network</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/doctor/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#D4DFEE] bg-[#FAF9F6] hover:border-[#1E50A2] text-[#111827] font-semibold text-[11px] uppercase tracking-[0.18em] transition-all no-underline"
              >
                <span>Practitioner Sign In</span>
                <ArrowUpRight className="w-4 h-4 text-[#1E50A2]" />
              </Link>
            </div>

            <p className="text-xs font-medium text-[#64748B] inline-flex items-center justify-center gap-2 pt-1">
              <CheckCircle2 className="w-4 h-4 text-[#1E50A2] shrink-0" />
              <span>Open to MD, DO, ND &amp; Licensed Clinical Nutritionists</span>
            </p>
          </div>

          {/* Balanced 4-Column Architectural Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-14 pt-12 border-t border-[#ECE8DF]">
            {[
              {
                icon: <Award className="w-4 h-4" />,
                title: 'Clinical-Grade Purity',
                text: 'Liposomal actives & chelates verified via independent third-party HPLC labs.',
              },
              {
                icon: <Users className="w-4 h-4" />,
                title: 'Custom Clinic Portal',
                text: 'Dedicated /dr/your-clinic storefront tailored to your practice protocols.',
              },
              {
                icon: <TrendingUp className="w-4 h-4" />,
                title: 'Transparent Payouts',
                text: 'Real-time referral & commission tracking inside your partner dashboard.',
              },
              {
                icon: <ShieldCheck className="w-4 h-4" />,
                title: 'Batch Lab Reports',
                text: 'Direct access to clinical monographs and batch certificates of analysis.',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="text-center space-y-3 px-2"
              >
                <div className="w-11 h-11 rounded-full bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center mx-auto">
                  {feat.icon}
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                  {feat.title}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#525E70] leading-relaxed">
                  {feat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 11. EDITORIAL TESTIMONIAL */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={revealVariants}
        className="py-16 sm:py-24 bg-[#EBF2FC]/60 border-y border-[#D8E3F2] text-center"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <FaQuoteLeft className="text-[#1E50A2]/20 w-10 h-10 mx-auto" />
          <p className="text-xl sm:text-2xl md:text-3xl font-serif italic leading-relaxed text-[#111827]">
            &ldquo;The cognitive clarity and recovery consistency I&apos;ve noticed since standardising my daily liposomal routine is remarkable.&rdquo;
          </p>
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E50A2] block">
              Alex Rivera
            </span>
            <span className="text-[11px] text-[#64748B] font-medium block">
              Performance Coach &amp; Endurance Athlete
            </span>
          </div>
        </div>
      </motion.section>

      {/* 12. FAQ ACCORDION (2 QUESTIONS PER COLUMN) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 space-y-2">
            <span className="text-[#1E50A2] font-semibold uppercase tracking-[0.25em] text-[10px]">
              Questions &amp; Answers
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          {(() => {
            const faqs = [
              {
                q: 'What makes Biohacker’s Fuel formulations different from standard supplements?',
                a: 'Our formulas prioritise bioavailable delivery forms—such as liposomal encapsulation and amino-acid chelates—alongside transparent, research-aligned dosing and third-party lab testing.',
              },
              {
                q: 'How does the Longevity Score Quiz work?',
                a: 'It evaluates five lifestyle & anthropometric domains—Metabolic, Fitness, Sleep, Nutrition & Sun, and Stress & Recovery—to estimate a supportive Wellness Score and highlight up to two priority habit or supplement areas.',
              },
              {
                q: 'Are batches third-party tested for purity?',
                a: 'Yes. Every batch undergoes third-party HPLC potency, heavy metals, and purity testing in accredited laboratories.',
              },
              {
                q: 'Can healthcare clinics recommend these protocols directly?',
                a: 'Yes. Clinicians can join our Practitioner Network to receive a custom referral portal, track client orders, and review product monographs.',
              },
            ];

            const renderFaqCard = (faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#E5E1D8] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer gap-4"
                  >
                    <span className="font-semibold text-[#111827] text-sm sm:text-base leading-snug">
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#1E50A2] text-white'
                          : 'bg-[#F2F6FB] text-[#1E50A2]'
                      }`}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-6 pt-1 text-[#4B5563] text-sm leading-relaxed border-t border-[#F4F1EA]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            };

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
                <div className="space-y-4">
                  {faqs.slice(0, 2).map((faq, idx) => renderFaqCard(faq, idx))}
                </div>
                <div className="space-y-4">
                  {faqs.slice(2, 4).map((faq, idx) => renderFaqCard(faq, idx + 2))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* 13. COMMUNITY FEED */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E5E1D8]">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#111827]">
            @BIOHACKERSFUEL_OFFICIAL
          </h3>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1E50A2] hover:text-[#163C7D] no-underline"
          >
            <FaInstagram size={14} /> Follow Community
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438',
            'https://images.unsplash.com/photo-1549476464-37392f717541',
            'https://images.unsplash.com/photo-1490645935967-10de6ba17061',
            'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5',
          ].map((img, idx) => (
            <div
              key={idx}
              className="aspect-square rounded-2xl sm:rounded-3xl overflow-hidden group relative border border-[#E5E1D8] bg-white"
            >
              <img
                src={`${img}?auto=format&fit=crop&q=80&w=500`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Biohacker's Fuel Community"
              />
              <div className="absolute inset-0 bg-[#1E50A2]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <FaInstagram className="text-white text-xl" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 14. APP COMPANION SECTION */}
      <AppDownloadSection />
    </div>
  );
};

export default Home;
