// src/components/CellularProtocolShowcase.jsx
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import cellularMacro from '../assets/generated/cellular-macro.jpg';
import heroFlatlay from '../assets/generated/hero-flatlay.jpg';
import heroEditorial from '../assets/generated/hero-editorial.jpg';
import catSleep from '../assets/generated/cat-sleep.jpg';

const PROTOCOL_STEPS = [
  {
    id: 'defence',
    step: '01',
    shortLabel: 'DEFENCE',
    tag: 'CELLULAR DEFENCE',
    title: 'Shield & Neutralise',
    subtitle: 'Liposomal Glutathione + Vitamin C Matrix',
    description:
      'Oxidative stress silently accelerates cellular wear every day. Our liposomal antioxidant defence combines reduced glutathione, NAC, selenium, and liposomal Vitamin C to protect intracellular redox balance and maintain optimal skin and tissue resilience.',
    highlights: [
      'Liposomal Glutathione 500 mg',
      'NAC 100 mg',
      'Vitamin C 80 mg',
      'Selenium 40 mcg',
    ],
    ctaText: 'Explore Cellular Defence',
    ctaLink: '/shop?category=Longevity',
    image: cellularMacro,
  },
  {
    id: 'energy',
    step: '02',
    shortLabel: 'ENERGY',
    tag: 'MITOCHONDRIAL ENERGY',
    title: 'Fuel & Activate',
    subtitle: 'Astaxanthin 10 mg + Tri-Form Magnesium',
    description:
      'True endurance begins inside the mitochondrial membrane. Haematococcus pluvialis Astaxanthin works across the lipid bilayer while triple-chelated Magnesium Glycinate, Malate, and Citrate support ATP synthesis, cellular energy metabolism, and mental clarity.',
    highlights: [
      'Astaxanthin 10 mg',
      'Magnesium Glycinate 1000 mg',
      'Magnesium Malate 400 mg',
    ],
    ctaText: 'Explore Energy Stack',
    ctaLink: '/shop?category=Energy',
    image: heroFlatlay,
  },
  {
    id: 'vascular',
    step: '03',
    shortLabel: 'VASCULAR',
    tag: 'CIRCULATION & METABOLIC',
    title: 'Circulate & Balance',
    subtitle: 'Omega-3 EPA/DHA + Vitamin E + L-Arginine',
    description:
      'Healthy ageing depends on flexible vasculature and balanced inflammatory signalling. Marine EPA & DHA (3:2 ratio), L-Arginine nitric-oxide precursor, Quercetin 500 mg, and lipid-soluble Vitamin E work together to support endothelial health and cellular signalling.',
    highlights: ['EPA 360 mg + DHA 240 mg', 'Quercetin 500 mg', 'L-Arginine 390 mg'],
    ctaText: 'Explore Metabolic Health',
    ctaLink: '/shop?category=Metabolic%20Health',
    image: heroEditorial,
  },
  {
    id: 'recovery',
    step: '04',
    shortLabel: 'RECOVERY',
    tag: 'SLEEP & RESTORATION',
    title: 'Restore & Rebuild',
    subtitle: 'MgD3 Neuromuscular & Night Recovery',
    description:
      'Deep restoration consolidates cellular repair overnight. Magnesium Glycinate paired with Vitamin D3 (600 IU) relaxes neuromuscular tension, regulates calcium metabolism, and supports calm, restorative sleep so you wake recharged.',
    highlights: ['Magnesium Glycinate 1,150 mg', 'Vitamin D3 600 IU', 'Nighttime Calm'],
    ctaText: 'Explore Sleep & Recovery',
    ctaLink: '/shop?category=Sleep',
    image: catSleep,
  },
];

const CellularProtocolShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      PROTOCOL_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROTOCOL_STEPS.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const activeStep = PROTOCOL_STEPS[activeIndex] || PROTOCOL_STEPS[0];
  const progressPercent = ((activeIndex + 1) / PROTOCOL_STEPS.length) * 100;

  const handleJumpToStep = (idx) => {
    setActiveIndex(idx);
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = Math.min(0.95, (idx + 0.35) / PROTOCOL_STEPS.length);
      window.scrollTo({
        top: docTop + targetProgress * scrollable,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="pt-20 sm:pt-28 pb-16 sm:pb-24 bg-[#F7F5F0] border-b border-[#E5E1D8]">
      {/* DESKTOP: Viewport-Locked Scroll Stage (Heading + Photo + Content stay aligned on scroll) */}
      <div ref={trackRef} className="hidden lg:block relative h-[460vh]">
        <div className="sticky top-28 h-[calc(100vh-7rem)] flex flex-col justify-center">
          <div className="max-w-7xl w-full mx-auto px-6 lg:px-8">
            {/* Section Intro (Always cleanly framed at top of stage) */}
            <div className="max-w-4xl mb-8 space-y-2">
              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
                <span className="w-6 h-[1px] bg-[#1E50A2]" />
                <span>The Four-Step Longevity System</span>
              </div>
              <h2 className="text-4xl xl:text-[2.75rem] font-serif font-medium text-[#111827] tracking-tight">
                Cellular Architecture, Step by Step
              </h2>
            </div>

            {/* Aligned 50/50 Grid */}
            <div className="grid grid-cols-12 gap-12 xl:gap-16 items-center">
              {/* LEFT: Photo + Progress Bar + 01/04 Selector */}
              <div className="col-span-5">
                <div className="relative bg-white rounded-2xl border border-[#DCE5F2] overflow-hidden shadow-xl shadow-[#1E50A2]/5">
                  <div className="h-[3px] w-full bg-[#EBF2FC] relative overflow-hidden">
                    <motion.div
                      className="h-full bg-[#1E50A2]"
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <div className="relative aspect-[4/3.3] bg-[#EEF3FA] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeStep.id}
                        src={activeStep.image}
                        alt={activeStep.title}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/40 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] bg-[#1E50A2]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full">
                        {activeStep.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Step Counter & Horizontal Tabs */}
                <div className="mt-5 pt-3 border-b border-[#E5E1D8] pb-3 flex items-end justify-between gap-4">
                  <div className="flex items-baseline gap-1.5">
                    <motion.span
                      key={activeStep.step}
                      initial={{ y: 6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="text-4xl font-light text-[#1E50A2] font-sans tracking-tight"
                    >
                      {activeStep.step}
                    </motion.span>
                    <span className="text-xs font-medium text-[#94A3B8]">/ 04</span>
                  </div>

                  <div className="flex items-center gap-5">
                    {PROTOCOL_STEPS.map((step, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => handleJumpToStep(idx)}
                          className={`relative pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                            isCurrent
                              ? 'text-[#1E50A2]'
                              : 'text-[#94A3B8] hover:text-[#111827]'
                          }`}
                        >
                          {step.shortLabel}
                          {isCurrent && (
                            <motion.span
                              layoutId="protocolUnderline"
                              className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-[#1E50A2]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT: Crossfading Active Step Details (Centered beside Photo) */}
              <div className="col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E50A2]">
                      <span>{activeStep.step}</span>
                      <span className="w-8 h-[1px] bg-[#1E50A2]" />
                      <span>{activeStep.tag}</span>
                    </div>

                    <h3 className="text-4xl xl:text-5xl font-serif font-medium text-[#111827] tracking-tight">
                      {activeStep.title}
                    </h3>

                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89047]">
                      {activeStep.subtitle}
                    </p>

                    <p className="text-sm xl:text-base text-[#4B5563] leading-relaxed max-w-xl font-normal pt-1">
                      {activeStep.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {activeStep.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="text-[11px] font-medium px-3.5 py-1.5 rounded-full bg-white border border-[#DCE5F2] text-[#1E50A2]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3">
                      <Link
                        to={activeStep.ctaLink}
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#1E50A2]/30 text-[#1E50A2] hover:bg-[#1E50A2] hover:text-white text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 no-underline group"
                      >
                        <span>{activeStep.ctaText}</span>
                        <ArrowRight
                          size={13}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Clean Interactive Tabbed Card */}
      <div className="lg:hidden py-14 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="mb-6 space-y-2">
          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
            <span className="w-6 h-[1px] bg-[#1E50A2]" />
            <span>The Four-Step Longevity System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#111827] tracking-tight">
            Cellular Architecture, Step by Step
          </h2>
        </div>

        {/* Mobile Step Pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {PROTOCOL_STEPS.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1E50A2] border-[#1E50A2] text-white'
                    : 'bg-white border-[#DCE5F2] text-[#4B5563]'
                }`}
              >
                {step.step} · {step.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE5F2] overflow-hidden shadow-sm">
          <div className="relative aspect-[4/3] bg-[#EEF3FA]">
            <img
              src={activeStep.image}
              alt={activeStep.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.2em] bg-[#1E50A2]/90 text-white px-3 py-1 rounded-full">
              {activeStep.tag}
            </span>
          </div>

          <div className="p-6 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#111827]">
              {activeStep.title}
            </h3>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B89047]">
              {activeStep.subtitle}
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {activeStep.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeStep.highlights.map((chip) => (
                <span
                  key={chip}
                  className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#F4F7FC] border border-[#DCE5F2] text-[#1E50A2]"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                to={activeStep.ctaLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E50A2] text-white text-[10px] font-semibold uppercase tracking-[0.18em] no-underline"
              >
                <span>{activeStep.ctaText}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CellularProtocolShowcase;
