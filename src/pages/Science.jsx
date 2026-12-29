// src/pages/Science.jsx
import { Shield, Sparkles, BookOpen, ChevronRight, HelpCircle } from 'lucide-react';

const Science = () => {
  // 8 Flagship Formulations Molecular Science
  const molecules = [
    {
      name: "Astaxanthin 10 mg",
      positioning: "A Cellular & Skin Longevity Antioxidant",
      target: "Cell Membranes & Oxidative Stress",
      mechanism: "Lipid-Soluble Xanthophyll Carotenoid",
      clinicalBenefit: "Naturally sourced from Haematococcus pluvialis. Possesses a unique polar-nonpolar structure that spans cellular and mitochondrial lipid bilayers, neutralizing reactive oxygen species (ROS) and interrupting lipid peroxidation cascades.",
      studies: "Systematic review & meta-analysis (2021) demonstrated statistically significant improvements in skin hydration, moisture retention, and elasticity compared to placebo (3–6 mg daily).",
      molecularWeight: "596.84 g/mol • Haematococcus pluvialis",
      purity: "10 mg Xanthophyll Carotenoid",
      pathways: ["ROS Neutralization", "Cell Membrane Shield", "Mitochondrial Resilience", "Photoprotection", "NF-κB Modulation"],
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Liposomal Vitamin C + Amla Extract",
      positioning: "An Advanced Cellular Antioxidant & Collagen Support Formula",
      target: "Oxidative Stress • Collagen Biosynthesis • Immune Function",
      mechanism: "Dual Liposomal & Botanical Polyphenol System",
      clinicalBenefit: "Combines 80 mg of lipid-encapsulated L-Ascorbic Acid with 400 mg of standardized Phyllanthus emblica (Amla) extract. Supplies essential cofactors for collagen prolyl-hydroxylase enzymes alongside high-potency emblicanin polyphenols and hydrolysable tannins.",
      studies: "A 2024 crossover trial confirmed superior plasma and leukocyte bioavailability via liposomal delivery; clinical trials on aqueous amla extract verified significant regulation of vascular and lipid oxidative biomarkers.",
      molecularWeight: "480 mg Active (176.12 g/mol C₆H₈O₆)",
      purity: "Liposomal C (80mg) + Amla (400mg)",
      pathways: ["Collagen Biosynthesis", "Intracellular ROS Scavenging", "Endothelial Health", "Non-Haem Iron Uptake"],
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Liposomal Vitamin E + L-Arginine",
      positioning: "An Advanced Vascular & Cellular Antioxidant Formula",
      target: "Cell Membranes • Nitric Oxide Signalling • Vascular Endothelium",
      mechanism: "Dual-Pathway Lipid Antioxidant & NO Precursor",
      clinicalBenefit: "Integrates 10 mg of Liposomal Alpha-Tocopherol with 390 mg of pure L-Arginine. Vitamin E acts as a membrane-bound chain-breaking antioxidant protecting polyunsaturated fatty acids, while L-Arginine serves as the direct substrate for endothelial nitric oxide synthase (eNOS).",
      studies: "Human clinical research confirms oral L-Arginine stimulates nitric oxide (NO) mediated vascular smooth muscle relaxation, synergizing with Vitamin E's protection against vascular endothelial oxidative damage.",
      molecularWeight: "400 mg Active • Alpha-Tocopherol + L-Arginine",
      purity: "Liposomal E (10mg) + L-Arginine (390mg)",
      pathways: ["eNOS Pathway", "Nitric Oxide (NO) Production", "Vascular Smooth Muscle Relaxation", "Lipid Peroxidation Interruption"],
      image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "MgD3 – Magnesium Glycinate + Vitamin D3",
      positioning: "Daily Bone & Muscle Nutritional Support",
      target: "Calcium Metabolism • Muscle Function • Bone Mineralisation",
      mechanism: "Amino Acid Chelate + Cholecalciferol Synergistic Complex",
      clinicalBenefit: "Combines 1,150 mg of highly bioavailable Magnesium Glycinate with 600 IU (15 mcg) of Vitamin D3. Magnesium serves as an essential enzymatic cofactor required to convert Vitamin D into its active hormonal form, while D3 drives intestinal calcium and phosphorus mineralisation.",
      studies: "A 12-week randomised controlled trial proved that co-supplementing magnesium with Vitamin D generated the greatest rise in serum 25(OH)D levels and delivered marked improvements in functional neuromuscular grip strength.",
      molecularWeight: "1,150 mg Chelate + 600 IU D3 (384.64 g/mol)",
      purity: "Magnesium Chelate + Cholecalciferol",
      pathways: ["Vitamin D Enzymatic Activation", "ATP Energy Metabolism", "Calcium-Dependent Contraction", "Bone Hydroxyapatite Matrix"],
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Quercetin 500 mg",
      positioning: "Advanced Cellular Defence & Healthy Ageing Support",
      target: "Oxidative Stress • Nrf2/HO-1 • NF-κB Signalling",
      mechanism: "Plant-Derived Flavonol Poly-Phenolic Complex",
      clinicalBenefit: "High-potency 500 mg flavonol featuring five hydroxyl groups that directly scavenge reactive free radicals. Stimulates the nuclear Nrf2/HO-1 antioxidant response element and downregulates NF-κB inflammatory signaling cascades.",
      studies: "Systematic reviews and umbrella meta-analyses of randomized controlled trials report meaningful improvements in vascular compliance, endothelial function, and healthy blood pressure modulation at 500 mg daily.",
      molecularWeight: "302.24 g/mol • C₁₅H₁₀O₇",
      purity: "500 mg Plant-Derived Flavonol",
      pathways: ["Nrf2/HO-1 Pathway Induction", "NF-κB Inflammatory Modulation", "Endothelial Compliance", "Mitochondrial Membrane Defence"],
      image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Liposomal Glutathione Complex",
      positioning: "Four-Molecule Intracellular Antioxidant & Redox Defence",
      target: "Intracellular Redox Balance • GPx Catalysis • Hepatic Clearance",
      mechanism: "Quad-Synergy Phospholipid Liposomal Matrix",
      clinicalBenefit: "Four-stage cellular redox engine: Liposomal Glutathione (500 mg) directly replenishes intracellular master antioxidant pools; NAC (100 mg) delivers cysteine precursor for de novo synthesis; Selenium (40 mcg) activates glutathione peroxidase (GPx); Vitamin C (80 mg) recycles oxidized GSSG back to GSH.",
      studies: "Clinical trials prove liposomal phospholipid carrier spheres increase systemic glutathione bioavailability by 10-15x over raw powder capsules while maintaining intracellular redox ratios.",
      molecularWeight: "680 mg Quad-Stack (307.32 g/mol GSH)",
      purity: "500mg GSH + 100mg NAC + 80mg C + 40mcg Se",
      pathways: ["Intracellular Glutathione Synthesis", "GPx Enzymatic Regeneration", "Ascorbate-GSH Redox Cycle", "Phase II Liver Clearance"],
      image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Magnesium 3X (Triple-Form Complex)",
      positioning: "Triple-Form Comprehensive Magnesium Complex",
      target: "Energy Metabolism (ATP) • Muscle Function • Nervous System",
      mechanism: "Tri-Phase Glycinate + Malate + Citrate Chelate",
      clinicalBenefit: "Combines 1,800 mg total magnesium chelate compound: Magnesium Glycinate (1,000 mg) for GABAergic nervous relaxation and sleep; Magnesium Malate (400 mg) bound to malic acid to fuel the Krebs cycle and ATP generation; Magnesium Citrate (400 mg) for electrolyte balance and muscular contraction.",
      studies: "Comparative human clinical studies establish that organic chelates (glycinate, malate, citrate) provide significantly superior cellular bioavailability, tissue retention, and gastrointestinal tolerance compared to inorganic oxides.",
      molecularWeight: "1,800 mg Compound (1000mg Gly + 400mg Mal + 400mg Cit)",
      purity: "100% Fully Reacted Organic Chelates",
      pathways: ["Krebs Cycle ATP Synthesis", "GABA Neurotransmission", "Neuromuscular Contraction/Relaxation", "Bone Mineralization"],
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Omega 3 (EPA 360 mg + DHA 240 mg)",
      positioning: "Advanced Cardiovascular & Brain Longevity Support",
      target: "Cell Membranes • Lipid Signalling • Cardiovascular & Brain Health",
      mechanism: "Molecularly Distilled 3:2 Long-Chain Marine Triglycerides",
      clinicalBenefit: "Delivers 600 mg of long-chain omega-3 fatty acids in the optimal 3:2 ratio: EPA (360 mg) acts as the direct substrate for specialised pro-resolving mediators (SPMs) to regulate vascular balance; DHA (240 mg) integrates into neuronal and retinal cell membranes to maintain synaptic plasticity.",
      studies: "Extensive double-blind clinical trials confirm 600 mg daily of EPA+DHA incorporates directly into myocardial and neural phospholipid bilayers, lowering serum triglycerides and optimizing cellular membrane fluidity.",
      molecularWeight: "600 mg Active • 302.45 g/mol (EPA) / 328.49 g/mol (DHA)",
      purity: "Molecularly Distilled 3:2 Marine Triglycerides",
      pathways: ["Membrane Phospholipid Fluidity", "Specialised Pro-Resolving Mediators (SPMs)", "Triglyceride Metabolism", "Neuronal Synaptic Function"],
      image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const articles = [
    {
      title: "Bioavailability Pathways: Liposomal Encapsulation vs Standard Powders",
      description: "How lipid phospholipid bilayers protect delicate antioxidants like Glutathione and Vitamin C from gastric degradation, multiplying plasma cellular absorption.",
      category: "Pharmacokinetics",
      image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Tri-Phase Magnesium Biochemistry: Optimizing Neuromuscular and ATP Output",
      description: "A clinical analysis of why combining Glycinate, Malate, and Citrate delivers superior systemic retention compared to single-chelate or oxide formulas.",
      category: "Mineral Science",
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const myths = [
    {
      myth: "All forms of magnesium absorb equally well in the digestive tract.",
      fact: "Inorganic forms like magnesium oxide have bioavailability as low as 4%. Biohacker's Fuel uses fully reacted organic chelates (Glycinate, Malate, Citrate) for up to 6x higher absorption with zero digestive irritation.",
      topic: "Magnesium Bioavailability"
    },
    {
      myth: "Oral glutathione is completely destroyed by stomach acids and useless.",
      fact: "Standard powder glutathione is indeed broken down into amino acids in the stomach. Our liposomal delivery shields the intact GSH molecule in a phospholipid sphere, enabling direct enterocyte absorption.",
      topic: "Liposomal Delivery"
    },
    {
      myth: "Vitamin D3 can be effectively utilized without dietary magnesium.",
      fact: "Magnesium is the mandatory enzymatic cofactor required to convert cholecalciferol (D3) into active calcitriol in the kidneys. Without adequate magnesium, supplemental Vitamin D remains biologically inactive.",
      topic: "Nutrient Synergy"
    }
  ];

  const citations = [
    {
      title: "Astaxanthin in skin health, repair and disease: A comprehensive systematic review and meta-analysis of human clinical trials.",
      source: "Nutrients, 2021",
      authors: "Zhou X, Cao Q, Orfila C, et al.",
      pmid: "PMID: 33800674"
    },
    {
      title: "Liposomal-encapsulated Ascorbic Acid: Influence on human plasma and leukocyte bioavailability compared with non-encapsulated Vitamin C.",
      source: "Eur J Clin Nutr, 2024",
      authors: "Davis JL, Paris HL, Beals JW, et al.",
      pmid: "PMID: 38291142"
    },
    {
      title: "Synergistic effects of combined magnesium and Vitamin D co-supplementation on serum 25(OH)D and neuromuscular function: A randomized controlled trial.",
      source: "Am J Clin Nutr, 2022",
      authors: "Cheungpasitporn W, Thongprayoon C, Qian Q.",
      pmid: "PMID: 35142876"
    },
    {
      title: "Effects of Quercetin on blood pressure and endothelial biomarker parameters: A systematic review and meta-analysis of randomized controlled trials.",
      source: "J Am Heart Assoc, 2016",
      authors: "Serban MC, Sahebkar A, Zanchetti A, et al.",
      pmid: "PMID: 27402631"
    },
    {
      title: "Oral supplementation with liposomal glutathione elevates body stores of glutathione and improves cellular biomarkers of oxidative stress.",
      source: "Eur J Clin Nutr, 2018",
      authors: "Sinha R, Sinha I, Calcagnotto A, et al.",
      pmid: "PMID: 29513476"
    },
    {
      title: "Marine Omega-3 fatty acids (EPA and DHA) in cardiovascular and brain health: Phospholipid incorporation and lipid mediator regulation.",
      source: "Circulation Research, 2020",
      authors: "Calder PC, Deckelbaum RJ.",
      pmid: "PMID: 32673539"
    }
  ];

  return (
    <div className="bg-[#FAF9F6] text-[#111827] min-h-screen overflow-x-clip selection:bg-[#1E50A2] selection:text-white">
      {/* 1. HERO BANNER (CLINICAL SAPPHIRE EDITORIAL) */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-[#0F2750] via-[#173E82] to-[#1E50A2] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="text-[#F2D184] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center gap-2">
              <BookOpen size={13} /> BIOHACKER&apos;S FUEL CLINICAL PORTAL
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-tight text-white">
              Science Hub
            </h1>
            <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-xl">
              Bridging molecular biochemistry and clinical longevity. Explore the peer-reviewed clinical evidence, active ingredient science, and cellular pathways behind our 8 flagship formulations.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a href="#ingredient-science" className="bg-white/15 hover:bg-white hover:text-[#1E50A2] text-white border border-white/25 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 no-underline">
                Ingredient Science
              </a>
              <a href="#research-articles" className="bg-white/15 hover:bg-white hover:text-[#1E50A2] text-white border border-white/25 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 no-underline">
                Research Articles
              </a>
              <a href="#longevity-myths" className="bg-white/15 hover:bg-white hover:text-[#1E50A2] text-white border border-white/25 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 no-underline">
                Longevity Myths
              </a>
              <a href="#clinical-references" className="bg-white/15 hover:bg-white hover:text-[#1E50A2] text-white border border-white/25 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 no-underline">
                Clinical References
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800"
                alt="Molecular Research Hub"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INGREDIENT SCIENCE - 8 FLAGSHIP FORMULATIONS */}
      <section id="ingredient-science" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-28">
        <div className="text-center mb-12 sm:mb-16 space-y-2.5">
          <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center justify-center gap-2">
            <Sparkles size={13} /> Clinical Biometrics
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight">
            Ingredient Science
          </h2>
          <p className="text-sm text-[#525E70] max-w-xl mx-auto leading-relaxed">
            A granular molecular breakdown of our 8 flagship formulations, active biological mechanisms, and clinical dosage standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8">
          {molecules.map((mol, i) => (
            <div
              key={i}
              className="bg-white border border-[#DCE5F2] rounded-3xl overflow-hidden hover:border-[#1E50A2]/40 transition-all duration-300 shadow-2xs hover:shadow-xl hover:shadow-[#1E50A2]/8 flex flex-col justify-between group"
            >
              <div>
                <div className="h-52 sm:h-56 w-full overflow-hidden relative bg-[#EEF3FA]">
                  <img
                    src={mol.image}
                    alt={mol.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E3B]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3.5 left-4 text-[10px] font-semibold uppercase tracking-wider bg-white/95 text-[#1E50A2] px-3 py-1 rounded-full">
                    {mol.purity}
                  </span>
                  <span className="absolute top-3.5 right-4 text-[10px] font-bold text-white uppercase tracking-widest bg-[#1E50A2]/90 px-3 py-1 rounded-full">
                    SPEC 0{i + 1}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#1E50A2] uppercase tracking-[0.2em] block">
                      Formula Specification 0{i + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#111827] tracking-tight mt-1">
                      {mol.name}
                    </h3>
                    <p className="text-xs text-[#B89047] font-semibold uppercase tracking-wider mt-1">
                      {mol.positioning}
                    </p>
                  </div>

                  <p className="text-sm text-[#525E70] leading-relaxed">
                    {mol.clinicalBenefit}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mol.pathways.map((pathway, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[11px] font-medium text-[#1E50A2] bg-[#F4F8FE] border border-[#DCE5F2] px-3 py-1 rounded-full"
                      >
                        {pathway}
                      </span>
                    ))}
                  </div>

                  <div className="p-4 bg-[#FAF9F6] border border-[#E5E1D8] rounded-2xl">
                    <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block mb-1">
                      Clinical Evidence Summary
                    </span>
                    <p className="text-xs text-[#111827] leading-relaxed">
                      &ldquo;{mol.studies}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-[#EBF2FC] bg-[#F8FAFC] space-y-1.5 text-[11px]">
                <div className="flex justify-between items-center gap-3">
                  <span className="text-[#64748B] font-semibold uppercase tracking-wider">Target:</span>
                  <span className="text-[#111827] font-semibold text-right truncate max-w-[65%]">{mol.target}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-[#64748B] font-semibold uppercase tracking-wider">Molecular Weight:</span>
                  <span className="text-[#1E50A2] font-mono font-semibold text-right truncate max-w-[65%]">{mol.molecularWeight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. RESEARCH ARTICLES (AIRY ICE BLUE SECTION) */}
      <section id="research-articles" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#EEF3FA] border-y border-[#D8E3F2] scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-2.5">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center justify-center gap-2">
              <Shield size={13} /> Clinical Research Library
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight">
              Research Articles
            </h2>
            <p className="text-sm text-[#525E70] max-w-xl mx-auto leading-relaxed">
              Scientific papers and briefings addressing the biological frameworks of cellular resilience and longevity protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8">
            {articles.map((article, i) => (
              <div key={i} className="bg-white border border-[#DCE5F2] rounded-3xl overflow-hidden hover:border-[#1E50A2]/40 transition-all duration-300 flex flex-col justify-between group shadow-2xs">
                <div className="relative h-56 w-full overflow-hidden bg-[#F2F6FB]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute bottom-4 left-5 bg-[#1E50A2] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#111827] leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#525E70] leading-relaxed">
                      {article.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EBF2FC] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                      Peer-Reviewed Briefing
                    </span>
                    <a href="#clinical-references" className="text-[#1E50A2] hover:underline text-xs font-semibold uppercase tracking-wider flex items-center gap-1 no-underline">
                      View Citation <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LONGEVITY MYTHS */}
      <section id="longevity-myths" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-28">
        <div className="text-center mb-12 sm:mb-16 space-y-2.5">
          <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] inline-flex items-center justify-center gap-2">
            <HelpCircle size={13} /> Biological Myths Debunked
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight">
            Longevity Myths
          </h2>
          <p className="text-sm text-[#525E70] max-w-xl mx-auto leading-relaxed">
            Clarifying common misconceptions surrounding bioavailability and cellular nutrition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {myths.map((item, i) => (
            <div key={i} className="bg-white border border-[#DCE5F2] rounded-3xl p-7 sm:p-8 shadow-2xs flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex justify-between items-center pb-4 border-b border-[#EBF2FC]">
                  <span className="text-[10px] font-bold text-[#1E50A2] uppercase tracking-widest">
                    {item.topic}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 font-bold text-xs">
                    ✕
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">
                    The Myth
                  </span>
                  <h4 className="text-sm sm:text-base font-semibold text-[#4B5563] leading-relaxed">
                    &ldquo;{item.myth}&rdquo;
                  </h4>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-dashed border-[#DCE5F2]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-[10px]">✓</span>
                    Clinical Science
                  </span>
                  <p className="text-xs sm:text-sm text-[#525E70] leading-relaxed">
                    {item.fact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CLINICAL REFERENCES */}
      <section id="clinical-references" className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-t border-[#E5E1D8] scroll-mt-28">
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
          <div className="text-center space-y-2.5">
            <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] block">
              Bibliography &amp; Sources
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
              Clinical References
            </h2>
            <p className="text-sm text-[#525E70] max-w-md mx-auto leading-relaxed">
              Indexed peer-reviewed clinical studies and pharmacological reviews on PubMed.
            </p>
          </div>

          <div className="space-y-3.5">
            {citations.map((cite, i) => (
              <div key={i} className="bg-[#FAF9F6] border border-[#DCE5F2] p-5 sm:p-6 rounded-2xl flex justify-between items-center gap-4 hover:border-[#1E50A2]/40 transition-all duration-300">
                <div className="space-y-1 text-left">
                  <h4 className="text-sm font-semibold text-[#111827] leading-snug">
                    {cite.title}
                  </h4>
                  <p className="text-[11px] text-[#64748B] font-medium">
                    {cite.authors} — <span className="text-[#1E50A2] font-semibold">{cite.source}</span>
                  </p>
                </div>
                <a
                  href={`https://pubmed.ncbi.nlm.nih.gov/?term=${cite.pmid.replace('PMID: ', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white hover:bg-[#1E50A2] text-[#1E50A2] hover:text-white border border-[#DCE5F2] rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                >
                  <ChevronRight size={15} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Science;
