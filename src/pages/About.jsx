import { Shield, Cpu, Clock, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import aboutLabImg from '../assets/generated/about-lab.jpg';
import cellularMacroImg from '../assets/generated/cellular-macro.jpg';

const About = () => {
  const revealVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const standards = [
    { label: '100% HPLC', sub: 'Third-Party Purity Verified' },
    { label: 'Liposomal', sub: 'Phospholipid Bilayer Delivery' },
    { label: 'Doctor-Led', sub: 'Clinician Protocol Aligned' },
    { label: 'Zero Fillers', sub: 'No Synthetic Binders or Dyes' },
  ];

  const pillars = [
    {
      num: '01',
      icon: <Shield className="text-[#1E50A2] w-5 h-5" />,
      title: 'Clinical Potency Standards',
      desc: 'Every batch is synthesized in certified facilities and verified through independent high-performance liquid chromatography (HPLC) assays for active concentration and heavy-metal safety.',
    },
    {
      num: '02',
      icon: <Cpu className="text-[#1E50A2] w-5 h-5" />,
      title: 'Liposomal & Chelated Delivery',
      desc: 'By encapsulating fragile actives inside sunflower-derived phospholipid bilayers and binding minerals to amino-acid chelates, each capsule is built for true cellular absorption.',
    },
    {
      num: '03',
      icon: <Clock className="text-[#1E50A2] w-5 h-5" />,
      title: 'Lifespan & Healthspan Focus',
      desc: 'From mitochondrial ATP output and vascular endothelial balance to restorative neuromuscular sleep, every formulation targets measurable daily biological resilience.',
    },
  ];

  const checkpoints = [
    {
      title: 'Bioavailable Forms First',
      desc: 'We select liposomal glutathione, Vitamin C, Vitamin E, and chelated magnesium forms rather than cheap bulk salts with poor uptake.',
    },
    {
      title: 'Transparent Batch Testing',
      desc: 'Each production lot undergoes independent identity, potency, and microbial screening prior to release.',
    },
    {
      title: 'Aligned With Practitioners',
      desc: 'Formulated alongside longevity physicians and clinical nutritionists so patients follow clear, repeatable daily stacks.',
    },
  ];

  return (
    <div className="bg-[#FAF9F6] text-[#111827] min-h-screen">
      {/* Airy Split Editorial Hero */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2]">
                <span className="w-6 h-[1.5px] bg-[#1E50A2]" />
                The Biohacker&apos;s Fuel Protocol
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
                Engineered for Human{' '}
                <span className="text-[#1E50A2]">Healthspan &amp; Longevity</span>
              </h1>

              <p className="text-base sm:text-lg text-[#525E70] leading-relaxed max-w-xl">
                Biohacker&apos;s Fuel bridges clinical pharmacology and everyday nutrition—pairing bioavailable liposomal and chelated molecules with rigorous third-party lab testing.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/science"
                  className="px-7 py-3.5 rounded-full bg-[#1E50A2] hover:bg-[#163C7D] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all no-underline inline-flex items-center gap-2 shadow-sm"
                >
                  <span>Explore Science Hub</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/shop"
                  className="px-7 py-3.5 rounded-full bg-white border border-[#DCE5F2] hover:border-[#1E50A2]/40 text-[#111827] hover:text-[#1E50A2] text-xs font-semibold uppercase tracking-[0.18em] transition-all no-underline"
                >
                  Shop Formulations
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden bg-white border border-[#DCE5F2] shadow-sm aspect-[16/10]">
                <img
                  src={aboutLabImg}
                  alt="Biohacker's Fuel Formulation Laboratory"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-white/92 backdrop-blur-md border border-[#DCE5F2] rounded-full px-4 py-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#1E50A2]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#111827]">
                    Batch Verified • Liposomal Architecture
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quiet Standards Strip */}
      <section className="bg-white border-y border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {standards.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xl sm:text-2xl font-semibold text-[#1E50A2] tracking-tight">
                  {item.label}
                </p>
                <p className="text-xs sm:text-sm text-[#525E70]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={revealVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <div className="max-w-2xl mb-12 sm:mb-14 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2] block">
            Formulation Standards
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Built Around Cellular Bioavailability
          </h2>
          <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
            Supplements only work if active molecules survive digestion and reach target tissue intact. Every formula starts from absorption kinetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((val) => (
            <div
              key={val.title}
              className="bg-white border border-[#DCE5F2] p-8 rounded-3xl space-y-5 hover:border-[#1E50A2]/40 hover:shadow-lg hover:shadow-[#1E50A2]/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 bg-[#EEF3FA] rounded-2xl flex items-center justify-center">
                  {val.icon}
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#94A3B8]">
                  {val.num}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-[#111827]">{val.title}</h3>
                <p className="text-sm text-[#525E70] leading-relaxed">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Quality & Delivery Split */}
      <section className="bg-white border-y border-[#E5E1D8] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#DCE5F2] bg-[#FAF9F6] aspect-square">
                <img
                  src={cellularMacroImg}
                  alt="Liposomal Cellular Encapsulation"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2] block">
                  Why Liposomal Matters
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                  From Raw Molecule to Intracellular Uptake
                </h2>
                <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
                  Conventional capsules lose potency to stomach acid and poor gut permeability. Our encapsulation architecture shields delicate antioxidants and fat-soluble micronutrients until uptake.
                </p>
              </div>

              <div className="space-y-5">
                {checkpoints.map((cp) => (
                  <div
                    key={cp.title}
                    className="flex items-start gap-3.5 pb-5 border-b border-[#EEF3FA] last:border-b-0 last:pb-0"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#1E50A2] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold text-[#111827]">
                        {cp.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525E70] leading-relaxed">
                        {cp.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Airy Bottom Assessment Callout */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0F2750] via-[#173E82] to-[#1E50A2] rounded-3xl px-7 py-10 sm:px-12 sm:py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                <Sparkles size={12} />
                Personalized Assessment
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Build Your Targeted Daily Protocol
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Answer a few quick questions about energy, sleep, and longevity goals to get doctor-aligned formulation matches.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/quiz"
                className="px-7 py-3.5 rounded-full bg-white text-[#1E50A2] hover:bg-[#EBF2FC] text-xs font-semibold uppercase tracking-[0.16em] transition-all no-underline inline-flex items-center gap-2"
              >
                <span>Take a Quiz</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-[0.16em] transition-all no-underline"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
