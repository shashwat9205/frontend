// src/pages/LongevityPrograms.jsx
import { useState } from 'react';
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
      className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 border group ${
        prog.featured
          ? 'bg-gradient-to-b from-[#F4F8FE] to-white text-[#111827] border-[#1E50A2] shadow-lg shadow-[#1E50A2]/10'
          : 'bg-white text-[#111827] border-[#DCE5F2] shadow-2xs hover:border-[#1E50A2]/40 hover:shadow-md'
      }`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${
              prog.featured
                ? 'bg-[#1E50A2] text-white'
                : 'bg-[#EBF2FC] text-[#1E50A2]'
            }`}
          >
            {prog.track} · {prog.duration}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF9F6] text-[#64748B] border border-[#E5E1D8]">
            {prog.positioning}
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#111827] tracking-tight leading-snug">
            {prog.name}
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B89047]">
            {prog.subtitle}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-[#EBF2FC] bg-[#FAF9F6] text-xs leading-relaxed text-[#525E70]">
          <span className="font-bold uppercase tracking-wider text-[10px] text-[#1E50A2] flex items-center gap-1.5 mb-1">
            <Users size={12} /> Target Audience
          </span>
          <span>{prog.target}</span>
        </div>

        <div className="space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B] flex items-center gap-1.5">
            <Layers size={12} className="text-[#1E50A2]" /> Protocol Formulations
          </span>
          <ul className="space-y-2">
            {prog.products.map((productName, pidx) => (
              <li key={pidx} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={15}
                  className="text-[#1E50A2] shrink-0 mt-0.5"
                />
                <span className="text-xs font-semibold text-[#111827]">
                  {productName}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 pt-4 border-t border-[#EBF2FC] text-xs leading-relaxed">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E50A2] flex items-center gap-1.5 mb-1">
              <Target size={12} /> Objective
            </span>
            <p className="text-[#525E70]">{prog.objective}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E50A2] flex items-center gap-1.5 mb-1">
              <Calendar size={12} /> Programme Structure
            </span>
            <p className="text-[#525E70]">{prog.structure}</p>
          </div>
        </div>
      </div>

      <div className="pt-6 mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-2.5 p-3 rounded-2xl border border-[#DCE5F2] bg-[#F8FAFC]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#EBF2FC] flex items-center justify-center text-[#1E50A2] shrink-0">
              <Stethoscope size={14} />
            </div>
            <span className="text-[11px] font-semibold text-[#111827] leading-tight">
              {prog.doctorConsults}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#EBF2FC] flex items-center justify-center text-[#1E50A2] shrink-0">
              <Activity size={14} />
            </div>
            <span className="text-[11px] font-semibold text-[#111827] leading-tight">
              {prog.fitnessConsults}
            </span>
          </div>
        </div>

        <div className="flex gap-2.5">
          <Link
            to="/contact"
            className="flex-1 text-center py-3.5 rounded-full bg-[#1E50A2] hover:bg-[#163C7D] text-white font-semibold uppercase tracking-wider text-[11px] transition-all no-underline shadow-sm"
          >
            Enroll Now
          </Link>
          <Link
            to="/shop"
            className="px-5 py-3.5 rounded-full font-semibold uppercase tracking-wider text-[11px] transition-all no-underline border border-[#DCE5F2] bg-white text-[#111827] hover:border-[#1E50A2] hover:text-[#1E50A2]"
          >
            Shop Stack
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAF9F6] text-[#111827] min-h-screen overflow-x-clip selection:bg-[#1E50A2] selection:text-white">
      {/* 1. HERO BANNER (CLINICAL SAPPHIRE) */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-[#0F2750] via-[#173E82] to-[#1E50A2] text-white">
        <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
          <span className="text-[#F2D184] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20">
            <Dna size={12} /> BIOHACKER&apos;S FUEL STRUCTURED PROTOCOLS
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-tight text-white">
            Longevity &amp; Wellness Programs
          </h1>

          <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose between our 12-month Annual 365 longevity programmes with quarterly reviews, or targeted 30-day Monthly protocols—backed by formulations, doctor consultations, and fitness coaching.
          </p>

          <div className="flex justify-center pt-4">
            <div className="bg-white/10 border border-white/20 p-1.5 rounded-full inline-flex flex-wrap justify-center gap-1.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTrack === 'all'
                    ? 'bg-white text-[#1E50A2] shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                All Protocols (6)
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('annual')}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTrack === 'annual'
                    ? 'bg-white text-[#1E50A2] shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Annual · 365 (12 Months)
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('monthly')}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTrack === 'monthly'
                    ? 'bg-white text-[#1E50A2] shadow-sm'
                    : 'text-white/85 hover:text-white'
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
          className="py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="space-y-2">
              <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] flex items-center gap-2">
                <Sparkles size={13} /> 12-Month Structured Journeys
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                Annual 365 Programmes
              </h2>
              <p className="text-sm text-[#525E70] max-w-xl">
                Year-round nutritional protocols with quarterly reviews, 4 doctor consultations, and 4 fitness consultations.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#1E50A2] bg-white border border-[#DCE5F2] px-4 py-2 rounded-full self-start sm:self-auto">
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
          className={`py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto ${
            activeTrack === 'all' ? 'border-t border-[#E5E1D8]' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="space-y-2">
              <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] flex items-center gap-2">
                <Calendar size={13} /> 30-Day Focused Stacks
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                Monthly 30 Protocols
              </h2>
              <p className="text-sm text-[#525E70] max-w-xl">
                Targeted 30-day supplement protocols designed for rapid antioxidant reset, daily wellness, or active athletic recovery.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#1E50A2] bg-white border border-[#DCE5F2] px-4 py-2 rounded-full self-start sm:self-auto">
              1 Doctor + 1 Fitness Consultation Included
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {monthlyPrograms.map(renderProgramCard)}
          </div>
        </motion.section>
      )}

      {/* 4. PROTOCOL OVERVIEW COMPARISON MATRIX (AIRY LIGHT TABLE) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={revealVariants}
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#EEF3FA] border-y border-[#D8E3F2]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-2.5">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center gap-2">
              <ShieldCheck size={13} /> Protocol Overview Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
              Compare All Protocols
            </h2>
            <p className="text-sm text-[#525E70] max-w-xl mx-auto">
              Side-by-side overview of duration, positioning, consultation cadence, and core formulations.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[#DCE5F2] bg-white shadow-2xs">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#EBF2FC] bg-[#F8FAFC] font-bold uppercase tracking-wider text-[#1E50A2] text-[10px]">
                  <th className="p-5 sm:p-6">Protocol</th>
                  <th className="p-5 sm:p-6">Duration</th>
                  <th className="p-5 sm:p-6">Focus</th>
                  <th className="p-5 sm:p-6">Consultations</th>
                  <th className="p-5 sm:p-6">Core Products</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-[#4B5563]">
                {allOverviewRows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="p-5 sm:p-6 font-semibold text-[#111827] text-sm whitespace-nowrap">
                      {row.shortName}
                    </td>
                    <td className="p-5 sm:p-6 whitespace-nowrap">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#EBF2FC] text-[#1E50A2]">
                        {row.duration}
                      </span>
                    </td>
                    <td className="p-5 sm:p-6 font-semibold text-[#B89047] whitespace-nowrap">
                      {row.positioning}
                    </td>
                    <td className="p-5 sm:p-6 text-xs text-[#4B5563] whitespace-nowrap">
                      {row.doctorConsults.replace(' Consultations', '').replace(' Consultation', '')} Doctor ·{' '}
                      {row.fitnessConsults.replace(' Consultations', '').replace(' Consultation', '')} Fitness
                    </td>
                    <td className="p-5 sm:p-6 text-xs text-[#4B5563]">
                      {row.products.join(' · ')}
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
        className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
      >
        <div className="bg-white border border-[#DCE5F2] rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xs">
          <div className="space-y-3 max-w-xl text-center lg:text-left">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center justify-center lg:justify-start gap-2">
              <Stethoscope size={13} /> Specialist Guidance
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight leading-snug">
              Unsure which protocol fits your goals?
            </h3>
            <p className="text-[#525E70] text-sm leading-relaxed">
              Take our interactive Biohacking Quiz or connect with our clinical coordinators to match your age, routine, and health priorities to the right 30-day or 365-day protocol.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <Link
              to="/quiz"
              className="bg-[#1E50A2] hover:bg-[#163C7D] text-white px-7 py-3.5 rounded-full font-semibold uppercase tracking-wider text-xs transition-all no-underline shadow-sm text-center"
            >
              Take the Quiz
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F8FE] border border-[#DCE5F2] text-[#111827] hover:text-[#1E50A2] px-7 py-3.5 rounded-full font-semibold uppercase tracking-wider text-xs transition-all no-underline"
            >
              <span>Consult Specialist</span>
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
