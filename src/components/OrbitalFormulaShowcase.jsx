// src/components/OrbitalFormulaShowcase.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, Layers, Stethoscope, ArrowRight } from 'lucide-react';
import bottleOrbit from '../assets/generated/bottle-orbit.jpg';

const ORBIT_FEATURES = [
  {
    id: 'bioavailable',
    metric: '10 MG',
    metricUnit: 'LIPID-SOLUBLE ACTIVE',
    subNote: 'Cross-membrane absorption',
    title: 'Liposomal & Chelated Bioavailability',
    desc: 'Designed for cellular uptake rather than basic gut breakdown — protecting actives with lipid-bilayer and amino-acid chelate systems.',
    icon: <Sparkles size={16} />,
  },
  {
    id: 'purity',
    metric: '100%',
    metricUnit: 'BATCH LAB VERIFIED',
    subNote: 'Zero synthetic fillers',
    title: 'Third-Party HPLC Purity Testing',
    desc: 'Every production lot is screened for active assay potency, heavy metals, and purity across ISO-certified laboratory panels.',
    icon: <ShieldCheck size={16} />,
  },
  {
    id: 'pillars',
    metric: '4 PILLARS',
    metricUnit: 'CELLULAR ARCHITECTURE',
    subNote: 'Defence • Energy • Sleep • Vascular',
    title: 'Four Core Longevity Vectors',
    desc: 'Structured nutritional coverage targeting oxidative stress, mitochondrial ATP, deep rest, and nitric-oxide endothelial flow.',
    icon: <Layers size={16} />,
  },
  {
    id: 'clinical',
    metric: 'MD LED',
    metricUnit: 'DOCTOR PROTOCOL DESIGN',
    subNote: 'Aligned with published human trials',
    title: 'Clinician-Guided Formulations',
    desc: 'Crafted in collaboration with practicing dermatology, metabolic wellness, and longevity advisors across India.',
    icon: <Stethoscope size={16} />,
  },
];

// Coordinates along a clean right-hand circular arc around the centered bottle
const NODE_POSITIONS = [
  { top: '12%', left: '72%' },
  { top: '36%', left: '84%' },
  { top: '62%', left: '84%' },
  { top: '84%', left: '70%' },
];

const OrbitalFormulaShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  useEffect(() => {
    if (!isAuto) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORBIT_FEATURES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isAuto]);

  const activeItem = ORBIT_FEATURES[activeIndex];
  const tickCount = 24;

  return (
    <section className="relative bg-[#05080F] text-white py-20 sm:py-28 overflow-hidden border-y border-white/5">
      {/* Subtle Cobalt Halo Glow behind Bottle (Gabit-style warm/sapphire radiance) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px] rounded-full bg-[radial-gradient(circle,rgba(45,108,223,0.42)_0%,rgba(30,80,162,0.16)_45%,transparent_72%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT HEADLINE COLUMN (Gabit.com/band style) */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6CA0FF]">
              <span className="w-5 h-[1px] bg-[#6CA0FF]" />
              Molecular Engineering
            </span>

            <h2 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight leading-[1.08] text-white">
              Crafted with more,{' '}
              <span className="text-[#5B8DEF]">built for daily longevity</span>
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mx-auto lg:mx-0">
              Clean active dosages encapsulated in clinical cobalt glass. Click any orbital milestone to inspect what powers every bottle.
            </p>

            {/* Quick Interactive Pills for Mobile/Accessibility */}
            <div className="pt-2 flex flex-wrap gap-2 justify-center lg:justify-start">
              <Link
                to="/shop"
                className="bg-[#2D6CDF] hover:bg-[#1E50A2] text-white px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors no-underline shadow-lg shadow-[#2D6CDF]/25"
              >
                Explore Range <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* CENTER ORBITAL BOTTLE + ANIMATED DIAL */}
          <div className="lg:col-span-4 flex items-center justify-center relative py-6">
            <div className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
              {/* Outer Rotating Radiant Tick Dial */}
              <motion.svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: activeIndex * 18 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {Array.from({ length: tickCount }).map((_, idx) => {
                  const angleDeg = (idx / tickCount) * 360 - 90;
                  const rad = (angleDeg * Math.PI) / 180;
                  const isHighlighted = idx >= 2 && idx <= 10;
                  const r1 = 88;
                  const r2 = idx % 2 === 0 ? 97 : 94;
                  return (
                    <line
                      key={idx}
                      x1={100 + r1 * Math.cos(rad)}
                      y1={100 + r1 * Math.sin(rad)}
                      x2={100 + r2 * Math.cos(rad)}
                      y2={100 + r2 * Math.sin(rad)}
                      stroke={isHighlighted ? '#5B8DEF' : 'rgba(255,255,255,0.18)'}
                      strokeWidth={idx % 2 === 0 ? '2' : '1.4'}
                      strokeLinecap="round"
                    />
                  );
                })}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="rgba(91,141,239,0.22)"
                  strokeWidth="0.75"
                  strokeDasharray="4 4"
                />
              </motion.svg>

              {/* Floating Bottle Image */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-[210px] h-[210px] sm:w-[255px] sm:h-[255px] rounded-full overflow-hidden flex items-center justify-center"
              >
                <img
                  src={bottleOrbit}
                  alt="Biohacker's Fuel Cobalt Glass Bottle"
                  className="w-full h-full object-contain mix-blend-lighten scale-110 select-none"
                />
              </motion.div>

              {/* Live Stat Callout below/beside mobile */}
              <div className="lg:hidden absolute -bottom-2 bg-[#0D1628]/95 border border-[#5B8DEF]/40 px-4 py-2 rounded-full text-center backdrop-blur-md">
                <span className="text-xs font-bold text-[#6CA0FF] uppercase tracking-widest">
                  {activeItem.metric} — {activeItem.metricUnit}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT ORBITAL ARC TIMELINE + STAT CALLOUT */}
          <div className="lg:col-span-4 relative">
            {/* Large Metric Display (like Gabit "18+ DAYS OF BATTERY LIFE") */}
            <div className="hidden lg:block mb-7 pl-4 border-l-2 border-[#5B8DEF]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="text-4xl xl:text-5xl font-bold text-[#5B8DEF] tracking-tight font-sans leading-none">
                    {activeItem.metric}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-white mt-1.5">
                    {activeItem.metricUnit}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{activeItem.subNote}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 4 Interactive Feature Rows */}
            <div className="space-y-3 relative">
              {ORBIT_FEATURES.map((feat, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => {
                      setIsAuto(false);
                      setActiveIndex(idx);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F1B33] border-[#5B8DEF]/70 shadow-lg shadow-[#2D6CDF]/15'
                        : 'bg-white/[0.02] border-white/10 opacity-60 hover:opacity-100 hover:border-white/25'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? 'bg-[#2D6CDF] border-[#5B8DEF] text-white'
                          : 'bg-white/5 border-white/15 text-[#6CA0FF]'
                      }`}
                    >
                      {feat.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1 line-clamp-2">
                        {feat.desc}
                      </p>
                    </div>
                    <span className="hidden">{NODE_POSITIONS[idx]?.top}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrbitalFormulaShowcase;
