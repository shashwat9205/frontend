// src/components/PurityClinicalTrio.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Moon,
  Droplets,
  FlaskConical,
  ArrowRight,
} from 'lucide-react';
import bottlesLineupImg from '../assets/generated/bottles-lineup-dark.jpg';

const LEFT_PILLS = [
  {
    label: 'Cellular Redox Defence',
    icon: <ShieldCheck size={15} />,
    offset: 'lg:translate-x-4',
  },
  {
    label: 'Collagen & Skin Support',
    icon: <Sparkles size={15} />,
    offset: 'lg:-translate-x-3',
  },
  {
    label: 'Mitochondrial ATP Fuel',
    icon: <Zap size={15} />,
    offset: 'lg:translate-x-5',
  },
];

const RIGHT_PILLS = [
  {
    label: 'Liposomal Bioavailability',
    icon: <Droplets size={15} />,
    offset: 'lg:-translate-x-4',
  },
  {
    label: 'Restorative Sleep Balance',
    icon: <Moon size={15} />,
    offset: 'lg:translate-x-3',
  },
  {
    label: 'Third-Party HPLC Purity',
    icon: <FlaskConical size={15} />,
    offset: 'lg:-translate-x-5',
  },
];

const PurityClinicalTrio = () => {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#E5E1D8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header (Purity theme inspired) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-2.5 mb-8 sm:mb-10"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#1E50A2] block">
            Targeted Longevity Care
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif italic font-medium text-[#111827] tracking-tight">
            Built for Daily Vitality
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] font-normal leading-relaxed">
            Powered by liposomal antioxidants &amp; chelated minerals for sustained cellular energy, skin resilience, and recovery.
          </p>
        </motion.div>

        {/* Center Bottle Trio Flanked by 6 Floating Feature Pills */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 py-2 sm:py-4">
          {/* Left Floating Pills (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-end gap-7 z-10">
            {LEFT_PILLS.map((pill, i) => (
              <motion.div
                key={pill.label}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.04, y: -2 }}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F7FB] border border-[#DCE5F2] shadow-sm hover:border-[#1E50A2]/45 hover:bg-[#EBF2FC] transition-colors cursor-default ${pill.offset}`}
              >
                <span className="w-7 h-7 rounded-full bg-white border border-[#DCE5F2] text-[#1E50A2] flex items-center justify-center shrink-0">
                  {pill.icon}
                </span>
                <span className="text-xs font-semibold text-[#111827] whitespace-nowrap">
                  {pill.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Center Product Lineup Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="w-full max-w-[600px] rounded-[2rem] overflow-hidden bg-[#081426] border border-[#DCE5F2] shadow-[0_24px_60px_-15px_rgba(14,37,77,0.22)] group">
              <img
                src={bottlesLineupImg}
                alt="Biohacker's Fuel Six-Formula Lineup"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out select-none"
              />
            </div>
          </motion.div>

          {/* Right Floating Pills (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-start gap-7 z-10">
            {RIGHT_PILLS.map((pill, i) => (
              <motion.div
                key={pill.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.04, y: -2 }}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F7FB] border border-[#DCE5F2] shadow-sm hover:border-[#1E50A2]/45 hover:bg-[#EBF2FC] transition-colors cursor-default ${pill.offset}`}
              >
                <span className="w-7 h-7 rounded-full bg-white border border-[#DCE5F2] text-[#1E50A2] flex items-center justify-center shrink-0">
                  {pill.icon}
                </span>
                <span className="text-xs font-semibold text-[#111827] whitespace-nowrap">
                  {pill.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mobile Responsive 2-Col Pills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 lg:hidden">
            {[...LEFT_PILLS, ...RIGHT_PILLS].map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-2 px-3 py-2.5 rounded-full bg-[#F5F7FB] border border-[#DCE5F2]"
              >
                <span className="w-6 h-6 rounded-full bg-white text-[#1E50A2] flex items-center justify-center shrink-0">
                  {pill.icon}
                </span>
                <span className="text-[11px] font-semibold text-[#111827] leading-tight">
                  {pill.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 sm:mt-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1E50A2] hover:bg-[#163C7D] text-white text-[11px] font-semibold uppercase tracking-[0.2em] shadow-md shadow-[#1E50A2]/15 transition-all no-underline"
          >
            <span>Explore All Formulations</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PurityClinicalTrio;
