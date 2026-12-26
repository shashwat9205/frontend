// src/components/AppDownloadSection.jsx
import { motion } from 'framer-motion';

const AppDownloadSection = () => {
  return (
    <section className="w-full bg-white text-[#111827] py-16 sm:py-24 px-4 sm:px-6 border-t border-[#E5E1D8] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#EBF2FC] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10">
        {/* App Mockup Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex justify-center w-full lg:w-1/2 order-2 lg:order-1"
        >
          <div className="relative group p-6 sm:p-10 rounded-[2.5rem] bg-[#F2F6FB] border border-[#DCE5F2]">
            <img
              src="/app.png"
              alt="Biohacker's Fuel Mobile App"
              className="relative w-[195px] sm:w-[240px] md:w-[270px] h-auto rounded-3xl shadow-2xl border border-white group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </motion.div>

        {/* Copy & Store Buttons */}
        <div className="w-full lg:w-1/2 text-center lg:text-left order-1 lg:order-2 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2FC] border border-[#C6DAF7] text-[#1E50A2] font-semibold uppercase tracking-[0.2em] text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E50A2] animate-pulse" />
            Mobile Companion
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#111827] font-serif font-medium tracking-tight leading-tight">
            Track Your Biology <br className="hidden sm:block" />
            <span className="text-[#1E50A2] italic">Wherever You Go</span>
          </h2>

          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
            Follow daily supplement timing, monitor lifestyle score progression, review science monographs, and reorder your formulas with one tap.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2 max-w-md mx-auto lg:mx-0">
            <a href="/shop" className="w-full sm:w-auto no-underline">
              <button
                type="button"
                className="flex items-center justify-center gap-3 bg-[#111827] hover:bg-[#1E50A2] text-white px-6 py-3.5 rounded-full transition-colors duration-300 w-full sm:w-auto cursor-pointer shadow-sm"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/888/888857.png"
                  alt="Google Play"
                  className="w-5 h-5 shrink-0"
                />
                <div className="text-left">
                  <p className="text-[8px] font-semibold uppercase tracking-widest text-slate-300 leading-none">
                    Get it on
                  </p>
                  <p className="font-semibold text-xs sm:text-sm font-sans leading-tight mt-0.5">
                    Google Play
                  </p>
                </div>
              </button>
            </a>

            <a href="/shop" className="w-full sm:w-auto no-underline">
              <button
                type="button"
                className="flex items-center justify-center gap-3 bg-white hover:bg-[#EBF2FC] text-[#111827] border border-[#D4DFEE] px-6 py-3.5 rounded-full transition-colors duration-300 w-full sm:w-auto cursor-pointer shadow-2xs"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/831/831276.png"
                  alt="App Store"
                  className="w-5 h-5 shrink-0"
                />
                <div className="text-left">
                  <p className="text-[8px] font-semibold uppercase tracking-widest text-[#64748B] leading-none">
                    Download on the
                  </p>
                  <p className="font-semibold text-xs sm:text-sm font-sans leading-tight mt-0.5">
                    App Store
                  </p>
                </div>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
