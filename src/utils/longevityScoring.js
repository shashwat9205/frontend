// src/utils/longevityScoring.js
// Scoring, metrics, habit guidance, lab reference ranges, and Biohacker's Fuel product mapping
// Strict compliance: wellness estimates only ("supports"/"helps" language, never medical diagnosis)

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    category: 'Sleep',
    question: 'How many hours do you usually sleep?',
    options: [
      { label: 'Under 5 hours', points: 0 },
      { label: '5 to 6 hours', points: 1 },
      { label: '6 to 7 hours', points: 3 },
      { label: '7 to 8 hours', points: 4 },
      { label: '9 or more hours', points: 3 },
    ],
  },
  {
    id: 'q2',
    category: 'Sleep',
    question: 'How often do you wake up feeling refreshed?',
    options: [
      { label: 'Never', points: 0 },
      { label: 'Rarely', points: 1 },
      { label: 'Sometimes', points: 2 },
      { label: 'Mostly', points: 3 },
      { label: 'Almost always', points: 4 },
    ],
  },
  {
    id: 'q3',
    category: 'Stress and Recovery',
    question: 'How would you rate your stress over the last month?',
    options: [
      { label: 'Overwhelming', points: 0 },
      { label: 'High', points: 1 },
      { label: 'Moderate', points: 2 },
      { label: 'Mild', points: 3 },
      { label: 'Very low', points: 4 },
    ],
  },
  {
    id: 'q4',
    category: 'Fitness',
    question: 'How many days a week do you do 30+ minutes of cardio (brisk walk, run, cycle, swim)?',
    options: [
      { label: '0 days', points: 0 },
      { label: '1 to 2 days', points: 1 },
      { label: '3 to 4 days', points: 3 },
      { label: '5 or more days', points: 4 },
    ],
  },
  {
    id: 'q5',
    category: 'Fitness',
    question: 'How often do you do strength training?',
    options: [
      { label: 'Never', points: 0 },
      { label: 'Occasionally', points: 1 },
      { label: '1 to 2 times a week', points: 3 },
      { label: '3 or more times a week', points: 4 },
    ],
  },
  {
    id: 'q6',
    category: 'Fitness',
    question: 'How much of your day do you spend sitting?',
    options: [
      { label: '10+ hours', points: 0 },
      { label: '8 to 10 hours', points: 1 },
      { label: '6 to 8 hours', points: 2 },
      { label: '4 to 6 hours', points: 3 },
      { label: 'Under 4 hours', points: 4 },
    ],
  },
  {
    id: 'q7',
    category: 'Nutrition and Sun',
    question: 'How many servings of vegetables and fruit do you eat daily?',
    options: [
      { label: '0 to 1 serving', points: 0 },
      { label: '2 servings', points: 1 },
      { label: '3 servings', points: 2 },
      { label: '4 servings', points: 3 },
      { label: '5 or more servings', points: 4 },
    ],
  },
  {
    id: 'q8',
    category: 'Nutrition and Sun',
    question: 'How often do you eat fried, packaged or sugary food?',
    options: [
      { label: 'Daily', points: 0 },
      { label: '4 to 6 times a week', points: 1 },
      { label: '2 to 3 times a week', points: 2 },
      { label: 'Once a week', points: 3 },
      { label: 'Rarely', points: 4 },
    ],
  },
  {
    id: 'q9',
    category: 'Nutrition and Sun',
    question: 'How much time do you spend in sunlight (face and arms exposed) on most days?',
    options: [
      { label: 'Almost none', points: 0 },
      { label: 'Under 10 min', points: 1 },
      { label: '10 to 20 min', points: 3 },
      { label: '20+ min', points: 4 },
    ],
  },
  {
    id: 'q10',
    category: 'Stress and Recovery',
    question: 'Smoking and alcohol?',
    options: [
      { label: 'Smoke daily', points: 0 },
      { label: 'Smoke occasionally or drink heavily', points: 1 },
      { label: 'Drink 3+ times a week', points: 2 },
      { label: 'Drink occasionally', points: 3 },
      { label: 'Neither', points: 4 },
    ],
  },
];

export function getScoreBand(score) {
  if (score >= 80) return { label: 'Thriving', color: 'text-emerald-600', badgeBg: 'bg-emerald-50 border-emerald-200 text-emerald-700' };
  if (score >= 60) return { label: 'On track', color: 'text-[#b89047]', badgeBg: 'bg-amber-50 border-amber-200 text-[#8c6a28]' };
  if (score >= 40) return { label: 'Room to grow', color: 'text-orange-600', badgeBg: 'bg-orange-50 border-orange-200 text-orange-700' };
  return { label: 'Time to reset', color: 'text-rose-600', badgeBg: 'bg-rose-50 border-rose-200 text-rose-700' };
}

export function getMetabolicScoreFromWHtR(whtr) {
  if (!whtr || whtr <= 0) return 50;
  if (whtr < 0.45) return 100;
  if (whtr <= 0.49) return 80;
  if (whtr <= 0.54) return 50;
  if (whtr <= 0.59) return 30;
  return 10;
}

export function getVo2Band(vo2Max, age, sex) {
  const isFemale = sex === 'female';
  // Age-adjusted guideline center (ml/kg/min)
  const ageAdjust = Math.max(0, (age - 25) * 0.25);
  const guidelineLow = (isFemale ? 31 : 37) - ageAdjust;
  const thrivingThreshold = (isFemale ? 42 : 49) - ageAdjust;

  let bandLabel = 'Meets your age group guideline';
  let bandTone = 'text-[#b89047] bg-amber-50 border-amber-200';
  if (vo2Max >= thrivingThreshold) {
    bandLabel = 'Above your age group guideline';
    bandTone = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  } else if (vo2Max < guidelineLow) {
    bandLabel = 'Below your age group guideline';
    bandTone = 'text-orange-700 bg-orange-50 border-orange-200';
  }

  const normalizedScore = Math.max(
    15,
    Math.min(100, Math.round(((vo2Max - (guidelineLow - 8)) / (thrivingThreshold + 6 - (guidelineLow - 8))) * 85 + 15))
  );

  return {
    vo2Max: Math.round(vo2Max * 10) / 10,
    bandLabel,
    bandTone,
    normalizedScore,
  };
}

export function computeLongevityReport(basics, answers, selfTests, skinInterest) {
  const age = Math.max(18, Math.min(100, Number(basics.age) || 35));
  const sex = basics.sex === 'female' ? 'female' : 'male';
  const heightCm = Math.max(100, Math.min(240, Number(basics.height) || 170));
  const weightKg = Math.max(30, Math.min(250, Number(basics.weight) || 70));
  const waistCm = Math.max(40, Math.min(200, Number(basics.waist) || 82));
  const hipCm = basics.hip ? Math.max(50, Math.min(220, Number(basics.hip))) : null;

  const whtr = waistCm / heightCm;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const whr = hipCm ? waistCm / hipCm : null;
  const bodyFatEstimate = Math.max(
    5,
    Math.min(55, 1.2 * bmi + 0.23 * age - 10.8 * (sex === 'male' ? 1 : 0) - 5.4)
  );

  const q1 = Number(answers.q1 ?? 2);
  const q2 = Number(answers.q2 ?? 2);
  const q3 = Number(answers.q3 ?? 2);
  const q4 = Number(answers.q4 ?? 2);
  const q5 = Number(answers.q5 ?? 2);
  const q6 = Number(answers.q6 ?? 2);
  const q7 = Number(answers.q7 ?? 2);
  const q8 = Number(answers.q8 ?? 2);
  const q9 = Number(answers.q9 ?? 2);
  const q10 = Number(answers.q10 ?? 2);

  // Sub-scores (0-100)
  const sleep = Math.round(((q1 + q2) / 8) * 100);
  const stressRecovery = Math.round(((q3 + q10) / 8) * 100);
  const nutritionSun = Math.round(((q7 + q8 + q9) / 12) * 100);
  const metabolic = getMetabolicScoreFromWHtR(whtr);

  // Optional Self-Tests
  const testScores = [];
  let vo2Card = null;
  const rhr = Number(selfTests.restingHr);
  if (rhr >= 35 && rhr <= 140) {
    const hrMax = 208 - 0.7 * age;
    const vo2Max = 15.3 * (hrMax / rhr);
    vo2Card = {
      ...getVo2Band(vo2Max, age, sex),
      restingHr: rhr,
      hrMax: Math.round(hrMax),
    };
    testScores.push(vo2Card.normalizedScore);
  }

  let sitToStandScore = null;
  if (selfTests.sitToStand !== '' && selfTests.sitToStand !== null && selfTests.sitToStand !== undefined) {
    const sts = Math.max(0, Math.min(10, Number(selfTests.sitToStand)));
    sitToStandScore = sts;
    testScores.push(sts * 10);
  }

  if (selfTests.oneLegBalance !== '' && Number(selfTests.oneLegBalance) >= 0) {
    const secs = Math.max(0, Math.min(60, Number(selfTests.oneLegBalance)));
    testScores.push(Math.round((secs / 60) * 100));
  }

  if (selfTests.strengthTest !== '' && Number(selfTests.strengthTest) >= 0) {
    const val = Number(selfTests.strengthTest);
    if (selfTests.strengthType === 'wall_sit') {
      testScores.push(Math.min(100, Math.round((val / 90) * 100)));
    } else {
      const target = sex === 'female' ? 25 : 35;
      testScores.push(Math.min(100, Math.round((val / target) * 100)));
    }
  }

  const baseFitness = ((q4 + q5 + q6) / 12) * 100;
  const fitness =
    testScores.length > 0
      ? Math.round((baseFitness + testScores.reduce((a, b) => a + b, 0) / testScores.length) / 2)
      : Math.round(baseFitness);

  // Overall Longevity Score (weighted)
  const overallScore = Math.round(
    metabolic * 0.25 +
      fitness * 0.25 +
      sleep * 0.2 +
      nutritionSun * 0.15 +
      stressRecovery * 0.15
  );

  // Lifestyle age (estimate): actual age + round((50 - overall) * 0.2), capped [-8, +10]
  const ageDelta = Math.max(-8, Math.min(10, Math.round((50 - overallScore) * 0.2)));
  const lifestyleAge = Math.max(18, age + ageDelta);

  const subScores = [
    { key: 'metabolic', label: 'Metabolic', score: metabolic, weight: '25%' },
    { key: 'fitness', label: 'Fitness', score: fitness, weight: '25%' },
    { key: 'sleep', label: 'Sleep', score: sleep, weight: '20%' },
    { key: 'nutritionSun', label: 'Nutrition & Sun', score: nutritionSun, weight: '15%' },
    { key: 'stressRecovery', label: 'Stress & Recovery', score: stressRecovery, weight: '15%' },
  ];

  const sortedByScore = [...subScores].sort((a, b) => b.score - a.score);
  const strongest = sortedByScore[0];
  const weakest = sortedByScore[sortedByScore.length - 1];

  return {
    actualAge: age,
    sex,
    overallScore,
    band: getScoreBand(overallScore),
    lifestyleAge,
    ageDelta,
    subScores,
    strongest,
    weakest,
    metrics: {
      bmi: Math.round(bmi * 10) / 10,
      whtr: Math.round(whtr * 100) / 100,
      whr: whr ? Math.round(whr * 100) / 100 : null,
      bodyFatEstimate: Math.round(bodyFatEstimate * 10) / 10,
    },
    vo2Card,
    sitToStandScore,
    usedSelfTests: testScores.length > 0,
    rawFlags: { q7, q9, skinInterest },
  };
}

export const HABIT_TIPS = {
  sleep: [
    'Keep a consistent sleep and wake schedule—even on weekends—to support your circadian rhythm.',
    'Dim bright screens and overhead lights 45–60 minutes before bed to help natural melatonin onset.',
    'Avoid heavy meals and caffeine at least 6–8 hours before sleep.',
  ],
  stressRecovery: [
    'Practice 5 minutes of slow nasal breathing (4-second inhale, 6-second exhale) between work blocks.',
    'Swap late-evening work notifications for a short walk or light stretching to help unwind.',
    'Keep alcohol-free weekdays to support deeper overnight recovery.',
  ],
  fitness: [
    'Aim for a brisk 20–30 minute walk after meals to support cardiovascular and glucose balance.',
    'Add 2 short bodyweight or resistance sessions per week to help maintain lean muscle.',
    'Break up desk sitting by standing or stretching for 3 minutes every hour.',
  ],
  nutritionSun: [
    'Add 1–2 extra servings of colourful vegetables or greens to lunch and dinner.',
    'Get 10–20 minutes of morning or midday sunlight on face and arms when comfortable.',
    'Replace one packaged or sugary snack a day with whole fruit, nuts, or seeds.',
  ],
  metabolic: [
    'Pair carbohydrates with protein and dietary fibre to help smooth post-meal energy.',
    'Take a 10–15 minute walk right after your largest meal of the day.',
    'Track waist-to-height ratio monthly alongside balanced meals and regular movement.',
  ],
};

// Section 7 Product Mapping (capped at 2 suggestions total, triggered when sub-score < 60)
export function getRecommendedSuggestions(report, allProducts = []) {
  const scoresByKey = Object.fromEntries(report.subScores.map((s) => [s.key, s.score]));
  const weakOrder = [...report.subScores]
    .filter((s) => s.score < 60)
    .sort((a, b) => a.score - b.score);

  const candidates = [];

  const pushCandidate = (name, keywords, safeFraming, area) => {
    if (!candidates.some((c) => c.name === name)) {
      const matched = allProducts.find((p) =>
        keywords.some((kw) => p.name?.toLowerCase().includes(kw))
      );
      candidates.push({
        name,
        safeFraming,
        area,
        product: matched || null,
      });
    }
  };

  for (const area of weakOrder) {
    if (area.key === 'sleep') {
      pushCandidate(
        'Magnesium 3X (Glycinate + Malate + Citrate)',
        ['magnesium 3x', 'magnesium'],
        'Magnesium supports relaxation and sleep routines.',
        'Sleep'
      );
    } else if (area.key === 'stressRecovery') {
      pushCandidate(
        'Liposomal Glutathione + NAC',
        ['glutathione'],
        "Supports your body's antioxidant defences.",
        'Stress & Recovery'
      );
      pushCandidate(
        'Magnesium 3X (Glycinate + Malate + Citrate)',
        ['magnesium 3x'],
        'Magnesium supports relaxation and neuromuscular calm.',
        'Stress & Recovery'
      );
    } else if (area.key === 'fitness') {
      pushCandidate(
        'Mg-D3 (Magnesium Glycinate + D3)',
        ['mg-d3', 'mgd3'],
        'Supports muscle, bone and neuromuscular health.',
        'Fitness'
      );
      pushCandidate(
        'Liposomal Vitamin E + L-Arginine',
        ['vitamin e', 'arginine'],
        'Supports circulation health and cellular antioxidant defence.',
        'Fitness'
      );
    } else if (area.key === 'metabolic') {
      pushCandidate(
        'Quercetin 500 mg',
        ['quercetin'],
        'Supports heart and overall metabolic wellness.',
        'Metabolic'
      );
      pushCandidate(
        'Omega 3 (EPA + DHA)',
        ['omega'],
        'Supports heart and overall metabolic wellness.',
        'Metabolic'
      );
    } else if (area.key === 'nutritionSun') {
      if (report.rawFlags.q9 <= 1) {
        pushCandidate(
          'Mg-D3 (Magnesium Glycinate + D3)',
          ['mg-d3', 'mgd3'],
          'Helps top up vitamin D when sun exposure is low.',
          'Nutrition & Sun'
        );
      }
      if (report.rawFlags.q7 <= 1 || scoresByKey.nutritionSun < 60) {
        pushCandidate(
          'Liposomal Vitamin C + Amla',
          ['vitamin c', 'amla'],
          'Supports daily antioxidant intake.',
          'Nutrition & Sun'
        );
      }
    }
  }

  if (report.rawFlags.skinInterest === 'yes') {
    pushCandidate(
      'Astaxanthin 10 mg',
      ['astaxanthin'],
      'Supports skin health from within.',
      'Skin & Hair Interest'
    );
  }

  // Strictly cap suggestions at 2 products per person
  return candidates.slice(0, 2);
}

export const LAB_MARKERS = [
  {
    id: 'hba1c',
    label: 'HbA1c',
    unit: '%',
    rangeLabel: 'Below 5.7%',
    placeholder: 'e.g. 5.4',
    check: (v) => v > 0 && v < 5.7,
  },
  {
    id: 'fastingGlucose',
    label: 'Fasting Glucose',
    unit: 'mg/dL',
    rangeLabel: '70 – 99 mg/dL',
    placeholder: 'e.g. 88',
    check: (v) => v >= 70 && v <= 99,
  },
  {
    id: 'vitaminD',
    label: 'Vitamin D (25-OH)',
    unit: 'ng/mL',
    rangeLabel: '30 – 100 ng/mL',
    placeholder: 'e.g. 38',
    check: (v) => v >= 30 && v <= 100,
  },
  {
    id: 'hsCrp',
    label: 'hs-CRP',
    unit: 'mg/L',
    rangeLabel: 'Below 3.0 mg/L',
    placeholder: 'e.g. 0.9',
    check: (v) => v >= 0 && v < 3.0,
  },
  {
    id: 'totalCholesterol',
    label: 'Total Cholesterol',
    unit: 'mg/dL',
    rangeLabel: 'Below 200 mg/dL',
    placeholder: 'e.g. 175',
    check: (v) => v > 0 && v < 200,
  },
  {
    id: 'triglycerides',
    label: 'Triglycerides',
    unit: 'mg/dL',
    rangeLabel: 'Below 150 mg/dL',
    placeholder: 'e.g. 110',
    check: (v) => v > 0 && v < 150,
  },
  {
    id: 'ldl',
    label: 'LDL Cholesterol',
    unit: 'mg/dL',
    rangeLabel: 'Below 100 mg/dL',
    placeholder: 'e.g. 90',
    check: (v) => v > 0 && v < 100,
  },
  {
    id: 'hdl',
    label: 'HDL Cholesterol',
    unit: 'mg/dL',
    rangeLabel: '40 mg/dL or higher',
    placeholder: 'e.g. 52',
    check: (v) => v >= 40,
  },
];
