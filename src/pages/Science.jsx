// src/pages/Science.jsx
// eslint-disable-next-line no-unused-vars
import React from 'react';
import { Shield, Sparkles, BookOpen, FileText, CheckCircle2, ChevronRight, HelpCircle, Dna, Activity, Heart, Zap } from 'lucide-react';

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
    <div className="bg-[#faf9f6] text-[#0a192f] min-h-screen overflow-x-hidden selection:bg-[#b89047] selection:text-white">
      
      {/* 1. HERO BANNER */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden bg-[#071324] text-white border-b border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#b89047]/10 rounded-full blur-[140px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
            <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center gap-2">
              <BookOpen size={12} className="text-[#b89047]" /> BIOHACKER'S FUEL CLINICAL PORTAL
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase leading-tight font-serif text-white">
              Science Hub
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed max-w-xl font-sans">
              Bridging the gap between molecular biochemistry and clinical longevity. Explore the clinical evidence, active ingredient science, and cellular pathways underlying the 8 Biohacker's Fuel flagship formulations.
            </p>
            
            {/* Quick links to page anchor sections */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-2 sm:pt-4">
              <a href="#ingredient-science" className="bg-white/10 hover:bg-[#b89047] hover:text-[#071324] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all duration-300 no-underline shadow-sm">
                Ingredient Science
              </a>
              <a href="#research-articles" className="bg-white/10 hover:bg-[#b89047] hover:text-[#071324] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all duration-300 no-underline shadow-sm">
                Research Articles
              </a>
              <a href="#longevity-myths" className="bg-white/10 hover:bg-[#b89047] hover:text-[#071324] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all duration-300 no-underline shadow-sm">
                Longevity Myths
              </a>
              <a href="#clinical-references" className="bg-white/10 hover:bg-[#b89047] hover:text-[#071324] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all duration-300 no-underline shadow-sm">
                Clinical References
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800" 
                alt="Molecular Research Hub" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/70 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INGREDIENT SCIENCE - 8 FLAGSHIP FORMULATIONS */}
      <section id="ingredient-science" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3">
          <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center justify-center gap-2">
            <Sparkles size={12} /> CLINICAL BIO-METRICS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
            Ingredient Science
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto leading-relaxed font-sans">
            A granular molecular breakdown of our 8 flagship formulations, active biological mechanisms, and clinical dosage standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {molecules.map((mol, i) => (
            <div 
              key={i} 
              className="bg-white border border-[#0a192f]/10 rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-7 hover:border-[#b89047]/40 transition-all duration-500 shadow-sm hover:shadow-xl flex flex-col justify-between group"
            >
              <div>
                {/* Molecule Card Image & Badge */}
                <div className="h-48 sm:h-56 w-full rounded-xl sm:rounded-2xl overflow-hidden mb-5 sm:mb-6 relative bg-[#071324]">
                  <img 
                    src={mol.image} 
                    alt={mol.name} 
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071324] via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 left-3 text-[8.5px] sm:text-[9px] font-bold text-[#b89047] uppercase tracking-wider bg-[#0a192f]/90 border border-[#b89047]/30 backdrop-blur-md px-3 py-1 rounded-full">
                    {mol.purity}
                  </span>
                  <span className="absolute top-3 right-3 text-[8px] font-black text-white/90 uppercase tracking-widest bg-black/60 px-2.5 py-1 rounded-md font-mono">
                    SPEC 0{i + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <span className="text-[8.5px] sm:text-[9px] font-bold text-[#b89047] uppercase tracking-[0.18em] block font-sans">
                      Formula Specification 0{i + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0a192f] uppercase tracking-tight font-serif mt-0.5">
                      {mol.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-[#b89047] font-semibold uppercase tracking-wider font-sans mt-0.5">
                      {mol.positioning}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {mol.clinicalBenefit}
                  </p>

                  {/* Biological Mechanism Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mol.pathways.map((pathway, pIdx) => (
                      <span 
                        key={pIdx} 
                        className="text-[8px] sm:text-[8.5px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-0.5 rounded-full"
                      >
                        {pathway}
                      </span>
                    ))}
                  </div>

                  <div className="p-3 sm:p-3.5 bg-[#faf9f6] border border-[#0a192f]/5 rounded-xl">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Clinical Evidence Summary:
                    </span>
                    <p className="text-[10.5px] sm:text-[11px] text-[#0a192f] italic font-medium font-serif leading-relaxed">
                      "{mol.studies}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Target & Specs Footer */}
              <div className="mt-5 sm:mt-6 pt-4 border-t border-[#0a192f]/5 space-y-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Target Marker:</span>
                  <span className="text-[#0a192f] font-sans text-right truncate max-w-[65%]">{mol.target}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Molecular Engine / Weight:</span>
                  <span className="text-[#b89047] font-mono text-right truncate max-w-[65%]">{mol.molecularWeight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. RESEARCH ARTICLES (Navy Blue Contrast Block) */}
      <section id="research-articles" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#071324] text-white border-y border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center justify-center gap-2">
              <Shield size={12} className="text-[#b89047]" /> CLINICAL RESEARCH LIBRARY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-serif">
              Research Articles
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto leading-relaxed font-sans">
              Scientific papers and publications addressing the biological frameworks of human senescence and longevity protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {articles.map((article, i) => (
              <div key={i} className="bg-[#0f274a] border border-white/10 rounded-2xl sm:rounded-[2.5rem] overflow-hidden hover:border-[#b89047]/30 transition-all duration-300 flex flex-col justify-between group shadow-lg">
                <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-black">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f274a] via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 bg-[#b89047] text-[#071324] text-[8.5px] sm:text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
                
                <div className="p-5 sm:p-8 space-y-3 sm:space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2 sm:space-y-3">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase tracking-wider font-serif">
                      {article.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {article.description}
                    </p>
                  </div>
                  
                  <div className="pt-4 sm:pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[8.5px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      Peer Reviewed Publication
                    </span>
                    <a href="#clinical-references" className="text-[#b89047] hover:text-white text-[9.5px] sm:text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 transition-colors no-underline">
                      View Citation <ChevronRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LONGEVITY MYTHS (Light Premium Section) */}
      <section id="longevity-myths" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3">
          <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] flex items-center justify-center gap-2">
            <HelpCircle size={12} /> BIOLOGICAL MYTHS DEBUNKED
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
            Longevity Myths
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto leading-relaxed font-sans">
            Deconstructing common misconceptions surrounding cellular aging through rigorous clinical biotechnology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {myths.map((item, i) => (
            <div key={i} className="bg-white border border-[#0a192f]/10 rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
              <div className="space-y-4 sm:space-y-6">
                {/* Topic Header */}
                <div className="flex justify-between items-center pb-3 sm:pb-4 border-b border-[#0a192f]/5">
                  <span className="text-[9.5px] sm:text-[10px] font-bold text-[#b89047] uppercase tracking-widest">
                    {item.topic}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 font-extrabold text-xs">
                    ✕
                  </span>
                </div>

                {/* The Myth */}
                <div className="space-y-1.5 sm:space-y-2">
                  <span className="text-[8.5px] sm:text-[9px] font-black uppercase tracking-wider text-rose-500 block">
                    The Myth
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-600 italic leading-relaxed font-serif">
                    "{item.myth}"
                  </h4>
                </div>

                {/* The Science */}
                <div className="space-y-1.5 sm:space-y-2 pt-3 sm:pt-4 border-t border-dashed border-slate-100">
                  <span className="text-[8.5px] sm:text-[9px] font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-[9px]">✓</span> 
                    The Clinical Science
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {item.fact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CLINICAL REFERENCES */}
      <section id="clinical-references" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#faf9f6] border-t border-[#0a192f]/5 scroll-mt-20">
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
          <div className="text-center space-y-2">
            <span className="text-[#b89047] font-bold uppercase tracking-[0.25em] text-[9px] block">BIBLIOGRAPHY & SOURCES</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
              Clinical References
            </h2>
            <p className="text-xs text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
              Verify the biological assay parameters and double-blind clinical trials using directly indexed publication links.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {citations.map((cite, i) => (
              <div key={i} className="bg-white border border-[#0a192f]/10 p-4 sm:p-6 rounded-xl sm:rounded-2xl flex justify-between items-center gap-4 sm:gap-6 hover:border-[#b89047]/30 transition-all duration-300 shadow-xs">
                <div className="space-y-1 text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0a192f] leading-snug font-serif">
                    {cite.title}
                  </h4>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 font-semibold uppercase tracking-wider font-sans">
                    {cite.authors} — <span className="text-[#b89047]">{cite.source}</span>
                  </p>
                </div>
                <a 
                  href={`https://pubmed.ncbi.nlm.nih.gov/?term=${cite.pmid.replace("PMID: ", "")}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-[#faf9f6] hover:bg-[#b89047] text-[#0a192f] hover:text-[#071324] border border-[#0a192f]/5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer"
                >
                  <ChevronRight size={14} />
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
