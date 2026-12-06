// src/pages/LongevityPrograms.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dna,
  Sparkles,
  CheckCircle2,
  Stethoscope,
  Activity,
  Users,
  Calendar,
  ArrowRight,
  Layers,
  Target,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';

const LongevityPrograms = () => {
  const [activeTrack, setActiveTrack] = useState('all'); // 'all' | 'annual' | 'monthly'

  const revealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  const annualPrograms = [
    {
      id: 'agewell-365',
      name: "Biohacker's AgeWell 365",
      shortName: 'AgeWell 365',
      subtitle: 'The Longevity Foundation',
      track: 'Annual Programme',
      duration: '12 Months',
      positioning: 'Premium longevity',
      target: 'Men and women aged 30–60+',
      products: [
        'Mg-D3',
        'Omega 3',
        'Quercetin',
        'Liposomal Vitamin C + Amla',
      ],
      objective:
        'Foundational nutritional support, healthy ageing, cardiovascular wellness, bone health and antioxidant support.',
      structure:
        'Core products reviewed every 3 months, with nutritional and lifestyle assessment.',
      doctorConsults: '4 Doctor Consultations',
      fitnessConsults: '4 Fitness Consultations',
      featured: false,
    },
    {
      id: 'cellular-365',
      name: "Biohacker's Cellular 365",
      shortName: 'Cellular 365',
      subtitle: 'The Cellular Defence Programme',
      track: 'Annual Programme',
      duration: '12 Months',
      positioning: 'Cellular wellness',
      target: 'Men and women aged 35–65+',
      products: [
        'Liposomal Glutathione + NAC + Selenium + Vitamin C',
        'Liposomal Vitamin C + Amla',
        'Astaxanthin 10 mg',
        'Quercetin',
        'Omega 3',
      ],
      objective:
        'Antioxidant nutrient support, skin health, cellular protection and overall wellness.',
      structure:
        'A core nutritional programme with periodic reassessment and adjustments rather than taking every antioxidant continuously.',
      doctorConsults: '4 Doctor Consultations',
      fitnessConsults: '4 Fitness Consultations',
      featured: true,
    },
    {
      id: 'performance-365',
      name: "Biohacker's Performance 365",
      shortName: 'Performance 365',
      subtitle: 'The Executive Vitality Programme',
      track: 'Annual Programme',
      duration: '12 Months',
      positioning: 'Executive vitality',
      target: 'CEOs, CXOs, entrepreneurs, active adults aged 30–60+',
      products: [
        'Magnesium 3X',
        'Omega 3',
        'Liposomal Vitamin E + L-Arginine',
        'Astaxanthin 10 mg',
        'Liposomal Vitamin C + Amla',
      ],
      objective:
        'Muscle function, energy metabolism, exercise recovery, cardiovascular nutrient support and daily vitality.',
      structure:
        'A 12-month programme with quarterly lifestyle, activity and nutritional reviews.',
      doctorConsults: '4 Doctor Consultations',
      fitnessConsults: '4 Fitness Consultations',
      featured: false,
    },
  ];

  const monthlyPrograms = [
    {
      id: 'cellular-reset-30',
      name: 'Cellular Reset 30',
      shortName: 'Cellular Reset 30',
      subtitle: 'The Antioxidant & Radiance Protocol',
      track: 'Monthly Protocol',
      duration: '30 Days',
      positioning: 'Antioxidant wellness',
      target:
        'Adults interested in antioxidant nutrition, skin health and overall wellness.',
      products: [
        'Liposomal Glutathione + NAC + Selenium + Vitamin C',
        'Liposomal Vitamin C + Amla',
        'Astaxanthin 10 mg',
      ],
      objective: 'A 30-day antioxidant nutrition programme.',
      structure:
        'Focused 30-day cellular radiance and antioxidant protocol with practitioner onboarding and fitness guidance.',
      doctorConsults: '1 Doctor Consultation',
      fitnessConsults: '1 Fitness Consultation',
      featured: false,
    },
    {
      id: 'daily-vitality-30',
      name: 'Daily Vitality 30',
      shortName: 'Daily Vitality 30',
      subtitle: 'The Essential Wellness Protocol',
      track: 'Monthly Protocol',
      duration: '30 Days',
      positioning: 'Daily nutrition',
      target:
        'Working professionals, adults above 30 and people beginning a daily supplement routine.',
      products: ['Mg-D3', 'Omega 3', 'Quercetin'],
      objective:
        'Everyday nutritional support for bone, muscle, cardiovascular and antioxidant health.',
      structure:
        'Foundational 30-day daily routine designed to establish consistent core micronutrient intake.',
      doctorConsults: '1 Doctor Consultation',
      fitnessConsults: '1 Fitness Consultation',
      featured: true,
    },
    {
      id: 'active-recovery-30',
      name: 'Active Recovery 30',
      shortName: 'Active Recovery 30',
      subtitle: 'The Performance & Recovery Protocol',
      track: 'Monthly Protocol',
      duration: '30 Days',
      positioning: 'Fitness & recovery',
      target:
        'Gym enthusiasts, fitness professionals, active adults and busy executives.',
      products: [
        'Magnesium 3X',
        'Omega 3',
        'Liposomal Vitamin E + L-Arginine',
      ],
      objective:
        'Nutritional support for muscle function, exercise recovery and cardiovascular wellness.',
      structure:
        'Targeted 30-day athletic and executive recovery stack paired with clinical and fitness alignment.',
      doctorConsults: '1 Doctor Consultation',
      fitnessConsults: '1 Fitness Consultation',
      featured: false,
    },
  ];

  const allOverviewRows = [...annualPrograms, ...monthlyPrograms];

  const renderProgramCard = (prog) => (
    <div
      key={prog.id}
      className={`relative rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 border group ${
        prog.featured
          ? 'bg-[#0a192f] text-white border-[#b89047]/40 shadow-xl hover:-translate-y-1.5'
          : 'bg-white text-[#0a192f] border-[#0a192f]/10 shadow-sm hover:shadow-xl hover:border-[#b89047]/40 hover:-translate-y-1.5'
      }`}
    >
      <div className="space-y-5">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${
              prog.featured
                ? 'bg-[#b89047]/20 text-[#d4af37] border-[#b89047]/40'
                : 'bg-[#b89047]/10 text-[#b89047] border-[#b89047]/25'
            }`}
          >
            {prog.track} • {prog.duration}
          </span>
          <span
            className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              prog.featured
                ? 'bg-white/10 text-slate-200'
                : 'bg-[#0a192f]/5 text-[#0a192f]/70'
            }`}
          >
            {prog.positioning}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h3
            className={`text-xl sm:text-2xl font-extrabold uppercase tracking-tight font-serif leading-snug ${
              prog.featured ? 'text-white' : 'text-[#0a192f]'
            }`}
          >
            {prog.name}
          </h3>
          <p className="text-xs font-bold uppercase tracking-wider text-[#b89047] font-sans">
            {prog.subtitle}
          </p>
        </div>

        {/* Target Audience */}
        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed font-sans ${
            prog.featured
              ? 'bg-white/[0.04] border-white/10 text-slate-300'
              : 'bg-[#faf9f6] border-[#0a192f]/5 text-slate-600'
          }`}
        >
          <span
            className={`font-bold uppercase tracking-wider text-[9px] flex items-center gap-1.5 mb-1 ${
              prog.featured ? 'text-[#d4af37]' : 'text-[#b89047]'
            }`}
          >
            <Users size={12} /> Target Audience
          </span>
          <span className="font-medium">{prog.target}</span>
        </div>

        {/* Products Included */}
        <div className="space-y-2.5">
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5 ${
              prog.featured ? 'text-slate-400' : 'text-slate-400'
            }`}
          >
            <Layers size={12} className="text-[#b89047]" /> Protocol Formulations
          </span>
          <ul className="space-y-2">
            {prog.products.map((productName, pidx) => (
              <li key={pidx} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={15}
                  className="text-[#b89047] shrink-0 mt-0.5"
                />
                <span
                  className={`text-xs font-semibold font-sans ${
                    prog.featured ? 'text-slate-100' : 'text-[#0a192f]'
                  }`}
                >
                  {productName}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Objective & Structure */}
        <div
          className={`space-y-3 pt-4 border-t text-xs leading-relaxed font-sans ${
            prog.featured ? 'border-white/10' : 'border-[#0a192f]/10'
          }`}
        >
          <div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#b89047] flex items-center gap-1.5 mb-1">
              <Target size={12} /> Objective
            </span>
            <p
              className={`font-medium ${
                prog.featured ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {prog.objective}
            </p>
          </div>
          <div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#b89047] flex items-center gap-1.5 mb-1">
              <Calendar size={12} /> Programme Structure
            </span>
            <p
              className={`font-medium ${
                prog.featured ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {prog.structure}
            </p>
          </div>
        </div>
      </div>

      {/* Consultations & CTA Footer */}
      <div className="pt-6 mt-6 space-y-4">
        <div
          className={`grid grid-cols-2 gap-2.5 p-3 rounded-2xl border ${
            prog.featured
              ? 'bg-[#071324] border-white/10'
              : 'bg-[#faf9f6] border-[#0a192f]/10'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#b89047]/15 flex items-center justify-center text-[#b89047] shrink-0">
              <Stethoscope size={14} />
            </div>
            <span
              className={`text-[10px] font-bold leading-tight ${
                prog.featured ? 'text-white' : 'text-[#0a192f]'
              }`}
            >
              {prog.doctorConsults}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#b89047]/15 flex items-center justify-center text-[#b89047] shrink-0">
              <Activity size={14} />
            </div>
            <span
              className={`text-[10px] font-bold leading-tight ${
                prog.featured ? 'text-white' : 'text-[#0a192f]'
              }`}
            >
              {prog.fitnessConsults}
            </span>
          </div>
        </div>

        <div className="flex gap-2.5">
          <Link
            to="/contact"
            className={`flex-1 text-center py-3.5 rounded-xl font-bold uppercase tracking-widest text-[9px] transition-all duration-300 no-underline active:scale-95 ${
              prog.featured
                ? 'bg-[#b89047] hover:bg-[#cba463] text-[#071324] shadow-lg'
                : 'bg-[#0a192f] hover:bg-[#b89047] text-white hover:text-[#071324]'
            }`}
          >
            Enroll Now
          </Link>
          <Link
            to="/shop"
            className={`px-4 py-3.5 rounded-xl font-bold uppercase tracking-widest text-[9px] transition-all duration-300 no-underline border active:scale-95 ${
              prog.featured
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-[#0a192f]/15 text-[#0a192f] hover:border-[#b89047] hover:text-[#b89047]'
            }`}
          >
            Shop Stack
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#faf9f6] text-[#0a192f] min-h-screen overflow-x-hidden selection:bg-[#b89047] selection:text-white">
      {/* 1. HERO BANNER (Matches Science Hub & Home Aesthetic) */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden bg-[#071324] text-white border-b border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#b89047]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
          <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Dna size={12} className="text-[#b89047]" /> BIOHACKER'S FUEL STRUCTURED PROTOCOLS
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase leading-tight font-serif text-white">
            Longevity & Wellness{' '}
            <span className="text-[#b89047]">Programs</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-medium font-sans">
            Choose between our 12-month structured Annual 365 longevity programmes with quarterly reviews, or targeted 30-day Monthly protocols—each backed by Biohacker's Fuel formulations, doctor consultations, and fitness coaching.
          </p>

          {/* Track Filter Pills */}
          <div className="flex justify-center pt-4">
            <div className="bg-white/5 border border-white/10 p-1.5 rounded-full inline-flex flex-wrap justify-center gap-1.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTrack === 'all'
                    ? 'bg-[#b89047] text-[#071324] shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                All Protocols (6)
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('annual')}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTrack === 'annual'
                    ? 'bg-[#b89047] text-[#071324] shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Annual · 365 (12 Months)
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('monthly')}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTrack === 'monthly'
                    ? 'bg-[#b89047] text-[#071324] shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Monthly · 30 (30 Days)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANNUAL 365 PROGRAMMES */}
      {(activeTrack === 'all' || activeTrack === 'annual') && (
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={revealVariants}
          className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div className="space-y-2">
              <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center gap-2">
                <Sparkles size={12} /> 12-MONTH STRUCTURED JOURNEYS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
                Annual 365 Programmes
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl font-sans">
                Year-round nutritional protocols with quarterly reviews, 4 doctor consultations, and 4 fitness consultations.
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0a192f] bg-white border border-[#0a192f]/10 px-4 py-2 rounded-full self-start sm:self-auto shadow-sm">
              4 Doctor + 4 Fitness Consultations Included
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {annualPrograms.map(renderProgramCard)}
          </div>
        </motion.section>
      )}

      {/* 3. MONTHLY 30 PROTOCOLS */}
      {(activeTrack === 'all' || activeTrack === 'monthly') && (
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={revealVariants}
          className={`py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto ${
            activeTrack === 'all' ? 'border-t border-[#0a192f]/10' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div className="space-y-2">
              <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center gap-2">
                <Calendar size={12} /> 30-DAY FOCUSED STACKS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
                Monthly 30 Protocols
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl font-sans">
                Targeted 30-day supplement protocols designed for rapid antioxidant reset, daily wellness, or active athletic recovery.
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0a192f] bg-white border border-[#0a192f]/10 px-4 py-2 rounded-full self-start sm:self-auto shadow-sm">
              1 Doctor + 1 Fitness Consultation Included
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {monthlyPrograms.map(renderProgramCard)}
          </div>
        </motion.section>
      )}

      {/* 4. PROTOCOL OVERVIEW COMPARISON MATRIX */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={revealVariants}
        className="py-14 sm:py-20 px-4 sm:px-6 bg-[#0a192f] text-white border-y border-white/5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14 space-y-2.5">
            <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] inline-flex items-center gap-2">
              <ShieldCheck size={12} /> PROTOCOL OVERVIEW MATRIX
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-serif">
              Compare All Protocols
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto font-sans">
              Side-by-side overview of duration, market positioning, consultation cadence, and core formulations.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[#071324] shadow-2xl">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] font-bold uppercase tracking-widest text-[#b89047] text-[10px]">
                  <th className="p-5 sm:p-6">Protocol</th>
                  <th className="p-5 sm:p-6">Duration</th>
                  <th className="p-5 sm:p-6">Market Positioning</th>
                  <th className="p-5 sm:p-6">Consultations</th>
                  <th className="p-5 sm:p-6">Core Products</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {allOverviewRows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="p-5 sm:p-6 font-bold text-white font-serif text-sm sm:text-base whitespace-nowrap">
                      {row.shortName}
                    </td>
                    <td className="p-5 sm:p-6 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white">
                        {row.duration}
                      </span>
                    </td>
                    <td className="p-5 sm:p-6 font-semibold text-[#d4af37] whitespace-nowrap">
                      {row.positioning}
                    </td>
                    <td className="p-5 sm:p-6 text-xs text-slate-300 whitespace-nowrap">
                      {row.doctorConsults.replace(' Consultations', '').replace(' Consultation', '')} Doctor •{' '}
                      {row.fitnessConsults.replace(' Consultations', '').replace(' Consultation', '')} Fitness
                    </td>
                    <td className="p-5 sm:p-6 text-xs text-slate-300">
                      {row.products.join(' • ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.section>

      {/* 5. SPECIALIST CONSULTATION CALLOUT */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={revealVariants}
        className="py-12 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
      >
        <div className="bg-white border border-[#0a192f]/10 rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm relative overflow-hidden">
          <div className="space-y-3 sm:space-y-4 max-w-xl text-center lg:text-left">
            <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] inline-flex items-center justify-center lg:justify-start gap-2">
              <Stethoscope size={12} /> SPECIALIST GUIDANCE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] uppercase tracking-tight leading-snug font-serif">
              Unsure which protocol fits your lifestyle & goals?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium font-sans">
              Take our interactive Biohacking Quiz or connect with our clinical coordinators to match your age, activity level, and health priorities to the right 30-day or 365-day protocol.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <Link
              to="/quiz"
              className="bg-[#0a192f] hover:bg-[#b89047] text-white hover:text-[#071324] px-7 py-4 rounded-xl font-bold uppercase tracking-wider text-[10px] transition-all no-underline shadow-md text-center"
            >
              Take Biohacking Quiz
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-[#b89047] hover:bg-[#cba463] text-[#071324] px-7 py-4 rounded-xl font-bold uppercase tracking-wider text-[10px] transition-all no-underline shadow-md"
            >
              Consult Specialist{' '}
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default LongevityPrograms;
