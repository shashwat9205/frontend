import { Shield, Cpu, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  const revealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <div className="bg-[#FAF9F6] text-[#111827] min-h-screen">
      {/* Clean Sapphire Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2750] via-[#173E82] to-[#1E50A2] text-white py-20 sm:py-28 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-5 relative z-10">
          <span className="text-[#F2D184] font-bold uppercase tracking-[0.26em] text-[10px] block">
            The Biohacker&apos;s Fuel Protocol
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-tight">
            Engineered for Human Healthspan &amp; Longevity
          </h1>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto">
            Biohacker&apos;s Fuel bridges clinical pharmacology and everyday nutrition—pairing bioavailable liposomal and chelated molecules with rigorous third-party lab testing.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/science"
              className="px-8 py-3.5 rounded-full bg-white text-[#1E50A2] hover:bg-[#EBF2FC] text-xs font-semibold uppercase tracking-[0.18em] transition-all no-underline inline-flex items-center gap-2 shadow-md"
            >
              <span>Explore Science Hub</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/shop"
              className="px-8 py-3.5 rounded-full border border-white/35 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-[0.18em] transition-all no-underline"
            >
              Shop Formulations
            </Link>
          </div>
        </div>
      </section>

      {/* Lab Imagery Break */}
      <div className="h-[340px] sm:h-[420px] w-full overflow-hidden border-y border-[#E5E1D8] relative bg-[#EEF3FA]">
        <img
          src="https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=85&w=1400"
          alt="Clinical Formulation Laboratory"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-[#0F2750]/20 pointer-events-none" />
      </div>

      {/* Core Pillars */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={revealVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2] block">
            Formulation Standards
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Built Around Cellular Bioavailability
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              icon: <Shield className="text-[#1E50A2] w-5 h-5" />,
              title: 'Clinical Potency Standards',
              desc: 'Every batch is synthesized in certified facilities and verified by independent high-performance liquid chromatography (HPLC) assays for purity and active concentration.',
            },
            {
              icon: <Cpu className="text-[#1E50A2] w-5 h-5" />,
              title: 'Liposomal & Chelated Delivery',
              desc: 'By encapsulating fragile actives inside phospholipid bilayers and binding minerals to amino-acid chelates, our formulas maximize absorption where cells need them.',
            },
            {
              icon: <Clock className="text-[#1E50A2] w-5 h-5" />,
              title: 'Lifespan & Healthspan Focus',
              desc: 'From mitochondrial resilience and vascular endothelium support to deep neuromuscular sleep, every protocol is designed for sustainable daily vitality.',
            },
          ].map((val) => (
            <div
              key={val.title}
              className="bg-white border border-[#DCE5F2] p-8 rounded-3xl space-y-4 shadow-2xs hover:border-[#1E50A2]/35 transition-colors"
            >
              <div className="w-12 h-12 bg-[#EBF2FC] rounded-2xl flex items-center justify-center">
                {val.icon}
              </div>
              <h3 className="text-lg font-semibold text-[#111827]">{val.title}</h3>
              <p className="text-sm text-[#525E70] leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default About;
