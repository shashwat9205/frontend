// src/components/AnnouncementBar.jsx
import { motion } from 'framer-motion';
import { Sparkles, Truck, ShieldCheck, FlaskConical } from 'lucide-react';

const TICKER_ITEMS = [
  { icon: <Truck size={11} />, text: 'Free Delivery on Orders Over ₹999' },
  { icon: <Sparkles size={11} />, text: 'Doctor-Led Cellular Longevity Protocols' },
  { icon: <ShieldCheck size={11} />, text: '100% Third-Party HPLC Purity Tested' },
  { icon: <FlaskConical size={11} />, text: 'Liposomal Bioavailable Formulations' },
];

const AnnouncementBar = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-[#102648] text-white h-9 flex items-center justify-between border-b border-white/10 overflow-hidden relative z-50">
      {/* Smooth Infinite Marquee Track */}
      <div className="flex-1 overflow-hidden relative">
        <motion.div
          className="flex items-center gap-8 whitespace-nowrap w-max"
          animate={{ x: ['0%', '-33.333%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
        >
          {repeated.map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-100"
            >
              <span className="text-[#7AA7FF]">{item.icon}</span>
              <span>{item.text}</span>
              <span className="text-[#7AA7FF]/60 ml-4">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right Currency / Region Indicator (Highseller style) */}
      <div className="hidden md:flex items-center gap-2 px-5 h-full bg-[#0C1D38] border-l border-white/10 shrink-0 text-[10px] font-semibold tracking-wider text-slate-200">
        <span aria-hidden="true">🇮🇳</span>
        <span>India (INR ₹)</span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
