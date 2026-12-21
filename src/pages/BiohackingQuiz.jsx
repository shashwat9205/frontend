// src/pages/BiohackingQuiz.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Dna,
  FlaskConical,
  HeartPulse,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Unlock,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { API_BASE_URL } from '../config';
import { getProductPricing } from '../utils/pricing';
import LongevityRadarChart from '../components/LongevityRadarChart';
import {
  QUIZ_QUESTIONS,
  HABIT_TIPS,
  LAB_MARKERS,
  computeLongevityReport,
  getRecommendedSuggestions,
} from '../utils/longevityScoring';

const COMPLIANCE_LINE =
  'This is a wellness estimate, not medical advice. Please consult your doctor for health concerns.';

const BiohackingQuiz = () => {
  const { addToCart } = useCart();

  // Flow stages: 'basics' | 'questions' | 'selfTests' | 'teaser' | 'fullReport'
  const [stage, setStage] = useState('basics');
  const [questionIndex, setQuestionIndex] = useState(0);

  // Step 1: Basics
  const [basics, setBasics] = useState({
    age: '',
    sex: 'male',
    height: '',
    weight: '',
    waist: '',
    hip: '',
  });
  const [basicsError, setBasicsError] = useState('');

  // Step 2: 10 Lifestyle Questions + optional skin/hair interest
  const [answers, setAnswers] = useState({});
  const [skinInterest, setSkinInterest] = useState('no');

  // Step 3: Optional Self-Tests
  const [selfTests, setSelfTests] = useState({
    restingHr: '',
    sitToStand: '',
    oneLegBalance: '',
    strengthType: 'pushups',
    strengthTest: '',
  });

  // Unlock Gate (Teaser -> Full Report)
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [leadData, setLeadData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    consent: false,
  });
  const [unlockError, setUnlockError] = useState('');

  // Optional Lab Tier
  const [showLabTier, setShowLabTier] = useState(false);
  const [labInputs, setLabInputs] = useState({});

  // Live Catalog
  const [allProducts, setAllProducts] = useState([]);
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetch(API_BASE_URL + 'api/products.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success' && Array.isArray(data.data)) {
          setAllProducts(data.data);
        }
      })
      .catch((err) => console.error('Error fetching products for quiz:', err));
  }, []);

  const handleBasicsContinue = (e) => {
    e.preventDefault();
    const age = Number(basics.age);
    const height = Number(basics.height);
    const weight = Number(basics.weight);
    const waist = Number(basics.waist);
    if (!age || age < 18 || age > 100) {
      setBasicsError('Please enter an age between 18 and 100.');
      return;
    }
    if (!height || height < 100 || height > 240) {
      setBasicsError('Please enter your height in cm (100–240).');
      return;
    }
    if (!weight || weight < 30 || weight > 250) {
      setBasicsError('Please enter your weight in kg (30–250).');
      return;
    }
    if (!waist || waist < 40 || waist > 200) {
      setBasicsError('Please enter your waist measurement in cm (40–200).');
      return;
    }
    setBasicsError('');
    setStage('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (qId, points, label) => {
    const updated = { ...answers, [qId]: points, [`${qId}_label`]: label };
    setAnswers(updated);
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setQuestionIndex((prev) => prev + 1), 180);
    }
  };

  const allTenAnswered = QUIZ_QUESTIONS.every((q) => answers[q.id] !== undefined);

  const finalizeTeaser = () => {
    const computed = computeLongevityReport(basics, answers, selfTests, skinInterest);
    setReport(computed);
    setStage('teaser');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    const hasContact = leadData.email.trim() !== '' || leadData.whatsapp.trim() !== '';
    if (!hasContact) {
      setUnlockError('Please provide either your email address or WhatsApp number.');
      return;
    }
    if (!leadData.consent) {
      setUnlockError('Please tick the privacy consent box to continue.');
      return;
    }
    setUnlockError('');
    setShowUnlockModal(false);
    setStage('fullReport');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setStage('basics');
    setQuestionIndex(0);
    setAnswers({});
    setSkinInterest('no');
    setSelfTests({
      restingHr: '',
      sitToStand: '',
      oneLegBalance: '',
      strengthType: 'pushups',
      strengthTest: '',
    });
    setLabInputs({});
    setReport(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPercent =
    stage === 'basics'
      ? 20
      : stage === 'questions'
        ? 25 + Math.round(((questionIndex + 1) / QUIZ_QUESTIONS.length) * 45)
        : stage === 'selfTests'
          ? 85
          : 100;

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const weakAreas = report ? report.subScores.filter((s) => s.score < 60) : [];
  const suggestedProducts = report ? getRecommendedSuggestions(report, allProducts) : [];

  return (
    <div className="bg-[#faf9f6] text-[#0a192f] min-h-screen py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Quiz Page Header */}
        <div className="text-center mb-8 space-y-2.5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a192f] text-[#d4af37] text-[9px] font-bold uppercase tracking-[0.22em]">
            <Dna size={12} /> 2-Minute Longevity Score Assessment
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#0a192f] uppercase tracking-tight font-serif">
            Longevity Score Quiz
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto font-medium">
            Get your Longevity Score out of 100, five lifestyle sub-scores, and your Lifestyle age (estimate).
          </p>
        </div>

        {/* Progress Bar during Quiz Steps */}
        {(stage === 'basics' || stage === 'questions' || stage === 'selfTests') && (
          <div className="bg-white border border-[#0a192f]/10 rounded-2xl p-4 mb-6 shadow-xs">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              <span>
                {stage === 'basics' && 'Step 1 of 3 · Basics (30 seconds)'}
                {stage === 'questions' &&
                  `Step 2 of 3 · Lifestyle Question ${questionIndex + 1} of ${QUIZ_QUESTIONS.length}`}
                {stage === 'selfTests' && 'Step 3 of 3 · Optional Self-Tests'}
              </span>
              <span className="text-[#b89047] font-mono">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#b89047] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* STEP 1: BASICS */}
        {stage === 'basics' && (
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleBasicsContinue}
            className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] font-serif uppercase tracking-tight">
                Step 1: Your Basics
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Used to calculate your BMI, waist-to-height ratio (WHtR), body fat estimate, and age-adjusted formulas.
              </p>
            </div>

            {basicsError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {basicsError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Age (Years) *
                </label>
                <input
                  type="number"
                  min="18"
                  max="100"
                  required
                  placeholder="e.g. 36"
                  value={basics.age}
                  onChange={(e) => setBasics({ ...basics, age: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Sex *
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'male', label: 'Male' },
                    { id: 'female', label: 'Female' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setBasics({ ...basics, sex: s.id })}
                      className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        basics.sex === s.id
                          ? 'bg-[#0a192f] text-white border-[#0a192f]'
                          : 'bg-[#faf9f6] text-slate-600 border-[#0a192f]/15 hover:border-[#b89047]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Height (cm) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="100"
                  max="240"
                  required
                  placeholder="e.g. 172"
                  value={basics.height}
                  onChange={(e) => setBasics({ ...basics, height: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Weight (kg) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="30"
                  max="250"
                  required
                  placeholder="e.g. 72"
                  value={basics.weight}
                  onChange={(e) => setBasics({ ...basics, weight: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Waist (cm) *{' '}
                  <span className="text-[#b89047] normal-case">(key metabolic marker)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="40"
                  max="200"
                  required
                  placeholder="e.g. 84"
                  value={basics.waist}
                  onChange={(e) => setBasics({ ...basics, waist: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Hip (cm) <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="50"
                  max="220"
                  placeholder="Optional (for waist-to-hip ratio)"
                  value={basics.hip}
                  onChange={(e) => setBasics({ ...basics, hip: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0a192f] hover:bg-[#b89047] text-white hover:text-[#071324] px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md"
              >
                Continue to 10 Questions <ArrowRight size={14} />
              </button>
            </div>
          </motion.form>
        )}

        {/* STEP 2: 10 LIFESTYLE QUESTIONS */}
        {stage === 'questions' && currentQuestion && (
          <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047]">
                    {currentQuestion.category} · Q{questionIndex + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] font-serif leading-snug">
                  {currentQuestion.question}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = answers[`${currentQuestion.id}_label`] === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelectOption(currentQuestion.id, opt.points, opt.label)}
                        className={`p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#b89047] bg-[#b89047]/10 text-[#0a192f]'
                            : 'border-[#0a192f]/10 bg-[#faf9f6] hover:border-[#b89047]/50 text-[#0a192f]'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-bold">{opt.label}</span>
                        <span className="w-5 h-5 rounded-full border border-[#0a192f]/20 flex items-center justify-center text-[10px] shrink-0">
                          {isSelected ? '✓' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Optional Skin or Hair Health Interest question on Q10 */}
                {questionIndex === QUIZ_QUESTIONS.length - 1 && (
                  <div className="pt-4 border-t border-[#0a192f]/10 space-y-2.5">
                    <p className="text-xs font-bold text-[#0a192f]">
                      Optional: Are you interested in supporting skin or hair health?
                    </p>
                    <div className="flex gap-3">
                      {[
                        { id: 'yes', label: 'Yes, include skin & hair focus' },
                        { id: 'no', label: 'No preference' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSkinInterest(opt.id)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            skinInterest === opt.id
                              ? 'bg-[#0a192f] text-white border-[#0a192f]'
                              : 'bg-[#faf9f6] text-slate-600 border-[#0a192f]/15'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-[#0a192f]/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  if (questionIndex > 0) setQuestionIndex(questionIndex - 1);
                  else setStage('basics');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#0a192f] cursor-pointer"
              >
                <ArrowLeft size={14} /> Back
              </button>

              {questionIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  disabled={answers[currentQuestion.id] === undefined}
                  onClick={() => setQuestionIndex(questionIndex + 1)}
                  className="inline-flex items-center gap-1.5 bg-[#0a192f] disabled:opacity-40 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Next <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allTenAnswered}
                  onClick={() => {
                    setStage('selfTests');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#b89047] hover:bg-[#cba463] disabled:opacity-40 text-[#071324] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  Continue to Optional Self-Tests <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: OPTIONAL SELF-TESTS */}
        {stage === 'selfTests' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047]">
                Extra Credit · Improves Accuracy
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] font-serif uppercase">
                Step 3: Optional Self-Tests
              </h2>
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#b89047] shrink-0" />
                Only do these if you feel well and it is safe for you. Leave any blank to skip.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-2">
                <label className="text-xs font-bold text-[#0a192f] block">
                  1. Resting Heart Rate (bpm)
                </label>
                <p className="text-[11px] text-slate-500">
                  Count your pulse for 60 seconds on waking. Estimates VO₂max for your age & sex.
                </p>
                <input
                  type="number"
                  min="35"
                  max="140"
                  placeholder="Optional (e.g. 64 bpm)"
                  value={selfTests.restingHr}
                  onChange={(e) => setSelfTests({ ...selfTests, restingHr: e.target.value })}
                  className="w-full bg-white border border-[#0a192f]/15 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-2">
                <label className="text-xs font-bold text-[#0a192f] block">
                  2. Sit-to-Stand Score (0 to 10)
                </label>
                <p className="text-[11px] text-slate-500">
                  Sit on the floor & stand up. Start at 10; subtract 1 per support used (hand, knee, forearm).
                </p>
                <input
                  type="number"
                  min="0"
                  max="10"
                  placeholder="Optional (0–10)"
                  value={selfTests.sitToStand}
                  onChange={(e) => setSelfTests({ ...selfTests, sitToStand: e.target.value })}
                  className="w-full bg-white border border-[#0a192f]/15 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-2">
                <label className="text-xs font-bold text-[#0a192f] block">
                  3. One-Leg Balance (seconds, up to 60)
                </label>
                <p className="text-[11px] text-slate-500">
                  Stand on one leg with eyes open and record how many seconds you hold.
                </p>
                <input
                  type="number"
                  min="0"
                  max="60"
                  placeholder="Optional (0–60 sec)"
                  value={selfTests.oneLegBalance}
                  onChange={(e) => setSelfTests({ ...selfTests, oneLegBalance: e.target.value })}
                  className="w-full bg-white border border-[#0a192f]/15 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-2">
                <label className="text-xs font-bold text-[#0a192f] block">
                  4. Push-ups or Wall-Sit Time
                </label>
                <div className="flex gap-2 mb-1">
                  <button
                    type="button"
                    onClick={() => setSelfTests({ ...selfTests, strengthType: 'pushups' })}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                      selfTests.strengthType === 'pushups'
                        ? 'bg-[#0a192f] text-white'
                        : 'bg-white border border-[#0a192f]/15 text-slate-600'
                    }`}
                  >
                    Push-ups (reps)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelfTests({ ...selfTests, strengthType: 'wall_sit' })}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                      selfTests.strengthType === 'wall_sit'
                        ? 'bg-[#0a192f] text-white'
                        : 'bg-white border border-[#0a192f]/15 text-slate-600'
                    }`}
                  >
                    Wall-Sit (sec)
                  </button>
                </div>
                <input
                  type="number"
                  min="0"
                  max="300"
                  placeholder={selfTests.strengthType === 'wall_sit' ? 'Optional (seconds)' : 'Optional (rep count)'}
                  value={selfTests.strengthTest}
                  onChange={(e) => setSelfTests({ ...selfTests, strengthTest: e.target.value })}
                  className="w-full bg-white border border-[#0a192f]/15 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#0a192f]/10 flex flex-col sm:flex-row justify-between items-center gap-3">
              <button
                type="button"
                onClick={() => setStage('questions')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#0a192f] cursor-pointer self-start sm:self-auto"
              >
                <ArrowLeft size={14} /> Back to Questions
              </button>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={finalizeTeaser}
                  className="px-6 py-3.5 rounded-xl border border-[#0a192f]/20 text-[#0a192f] hover:bg-slate-50 text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Skip Self-Tests & View Result
                </button>
                <button
                  type="button"
                  onClick={finalizeTeaser}
                  className="inline-flex items-center justify-center gap-2 bg-[#b89047] hover:bg-[#cba463] text-[#071324] px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer shadow-md"
                >
                  Calculate My Longevity Score <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 4: TEASER RESULT (BEFORE SIGN-UP) */}
        {stage === 'teaser' && report && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-[#071324] text-white rounded-3xl p-6 sm:p-12 border border-white/10 shadow-2xl text-center space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#d4af37] text-[9px] font-bold uppercase tracking-widest">
                <Sparkles size={12} /> Teaser Summary · {report.band.label}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto items-center">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Overall Longevity Score
                  </p>
                  <div className="text-5xl font-black font-mono text-white mt-2">
                    {report.overallScore}
                    <span className="text-lg text-[#b89047]">/100</span>
                  </div>
                  <span className="inline-block mt-2 px-3 py-0.5 rounded-full bg-[#b89047]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider">
                    {report.band.label}
                  </span>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Lifestyle age (estimate)
                  </p>
                  <div className="text-5xl font-black font-mono text-[#d4af37] mt-2">
                    {report.lifestyleAge}
                    <span className="text-base text-slate-300 ml-1">YRS</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2">
                    Your actual age is <span className="font-bold text-white">{report.actualAge}</span>
                  </p>
                </div>
              </div>

              <div className="max-w-xl mx-auto space-y-4">
                <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
                  Your <span className="text-white font-bold">Lifestyle age (estimate) is {report.lifestyleAge}</span>. You&apos;re {report.actualAge}.{' '}
                  Your <span className="text-[#d4af37] font-bold">{report.weakest.label}</span> score ({report.weakest.score}/100) is holding you back. Unlock your full report.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300 block">
                      Strongest Sub-Score
                    </span>
                    <span className="text-base font-bold text-white">
                      {report.strongest.label} ({report.strongest.score}/100)
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 block">
                      Area to Focus
                    </span>
                    <span className="text-base font-bold text-white">
                      {report.weakest.label} ({report.weakest.score}/100)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowUnlockModal(true)}
                  className="inline-flex items-center justify-center gap-2 bg-[#b89047] hover:bg-[#cba463] text-[#071324] px-9 py-4 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl transition-all cursor-pointer"
                >
                  <Unlock size={14} /> Unlock Your Full Report
                </button>
              </div>

              <p className="text-[11px] text-slate-400 border-t border-white/10 pt-4">
                {COMPLIANCE_LINE}
              </p>
            </div>
          </motion.div>
        )}

        {/* STEP 5 MODAL: EMAIL OR WHATSAPP GATE WITH PRIVACY CONSENT */}
        {showUnlockModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#0a192f]/10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047] flex items-center gap-1.5">
                  <Lock size={12} /> Free Full Breakdown
                </span>
                <button
                  type="button"
                  onClick={() => setShowUnlockModal(false)}
                  className="text-slate-400 hover:text-slate-700 text-2xl leading-none cursor-pointer"
                >
                  &times;
                </button>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-[#0a192f] font-serif">
                  Unlock Your Full Longevity Report
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Includes your 5 sub-score radar chart, BMI & WHtR breakdown, habit tips, and areas to explore.
                </p>
              </div>

              {unlockError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                  {unlockError}
                </div>
              )}

              <form onSubmit={handleUnlockSubmit} className="space-y-3.5">
                <input
                  type="text"
                  placeholder="Your Name (optional)"
                  value={leadData.name}
                  onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-xs font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={leadData.email}
                  onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-xs font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />
                <input
                  type="tel"
                  placeholder="Or WhatsApp Number (e.g. +91 98...)"
                  value={leadData.whatsapp}
                  onChange={(e) => setLeadData({ ...leadData, whatsapp: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#0a192f]/15 rounded-xl px-4 py-3 text-xs font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                />

                <label className="flex items-start gap-2.5 text-[11px] text-slate-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={leadData.consent}
                    onChange={(e) => setLeadData({ ...leadData, consent: e.target.checked })}
                    className="mt-0.5 w-4 h-4 accent-[#b89047] rounded shrink-0"
                  />
                  <span>
                    <strong className="text-[#0a192f]">Privacy Notice & Consent:</strong> I consent to Biohacker&apos;s Fuel storing my email/WhatsApp number and quiz inputs to provide my wellness report.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#0a192f] hover:bg-[#b89047] text-white hover:text-[#071324] py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md"
                >
                  View Full Report
                </button>
              </form>
            </div>
          </div>
        )}

        {/* FULL REPORT */}
        {stage === 'fullReport' && report && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Top Summary Banner */}
            <div className="bg-[#071324] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37] flex items-center gap-1.5">
                    <CheckCircle2 size={13} /> Full Longevity Report{leadData.name ? ` · ${leadData.name}` : ''}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold font-serif uppercase">
                    Overall Score: {report.overallScore}/100{' '}
                    <span className="text-[#b89047]">({report.band.label})</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Lifestyle age (estimate): <strong className="text-white">{report.lifestyleAge} years</strong> · Actual age: <strong className="text-white">{report.actualAge}</strong> · Compared against <span className="text-[#d4af37]">your age group guideline</span>.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center shrink-0">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                    Lifestyle age (estimate)
                  </span>
                  <span className="text-3xl font-black font-mono text-[#d4af37]">
                    {report.lifestyleAge} <span className="text-sm text-white">YRS</span>
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 border-t border-white/10 mt-6 pt-4">
                {COMPLIANCE_LINE}
              </p>
            </div>

            {/* 5 Sub-Scores + Radar Chart */}
            <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 flex flex-col items-center">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-[#0a192f] mb-4">
                  Five Sub-Scores Breakdown
                </h3>
                <LongevityRadarChart subScores={report.subScores} />
              </div>

              <div className="lg:col-span-6 space-y-4">
                {report.subScores.map((s) => (
                  <div key={s.key} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-[#0a192f]">
                        {s.label} <span className="text-[10px] text-slate-400">({s.weight})</span>
                      </span>
                      <span className="font-mono text-[#0a192f]">{s.score}/100</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          s.score >= 80
                            ? 'bg-emerald-500'
                            : s.score >= 60
                              ? 'bg-[#b89047]'
                              : 'bg-orange-500'
                        }`}
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Separate BMI & WHtR Cards (+ optional Body Fat / VO2max / Sit-to-Stand) */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* BMI Card */}
                <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 shadow-xs space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Body Mass Index (BMI)
                  </span>
                  <div className="text-3xl font-black font-mono text-[#0a192f]">
                    {report.metrics.bmi} <span className="text-xs font-sans text-slate-500">kg/m²</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Body fat estimate: <strong className="text-[#0a192f]">{report.metrics.bodyFatEstimate}%</strong>
                    {report.metrics.whr ? ` · Waist-to-hip ratio: ${report.metrics.whr}` : ''}
                  </p>
                </div>

                {/* WHtR Card */}
                <div className="bg-white border border-[#b89047]/35 rounded-3xl p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047]">
                      Waist-to-Height Ratio (WHtR)
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#8c6a28] border border-amber-200">
                      Metabolic: {report.subScores.find((s) => s.key === 'metabolic')?.score}/100
                    </span>
                  </div>
                  <div className="text-3xl font-black font-mono text-[#0a192f]">
                    {report.metrics.whtr}
                  </div>
                  <p className="text-xs text-slate-600 font-medium">
                    WHtR is a better signal than BMI because it reflects belly fat.
                  </p>
                </div>
              </div>

              {/* Optional VO2max & Sit-to-Stand Fitness Cards */}
              {(report.vo2Card || report.sitToStandScore !== null) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {report.vo2Card && (
                    <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 shadow-xs space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047] flex items-center gap-1.5">
                        <HeartPulse size={13} /> Estimated VO₂max (from Resting HR)
                      </span>
                      <div className="text-3xl font-black font-mono text-[#0a192f]">
                        {report.vo2Card.vo2Max}{' '}
                        <span className="text-xs font-sans text-slate-500">mL/kg/min</span>
                      </div>
                      <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${report.vo2Card.bandTone}`}>
                        {report.vo2Card.bandLabel}
                      </span>
                    </div>
                  )}

                  {report.sitToStandScore !== null && (
                    <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 shadow-xs space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047] flex items-center gap-1.5">
                        <Activity size={13} /> Sit-to-Stand Mobility Score
                      </span>
                      <div className="text-3xl font-black font-mono text-[#0a192f]">
                        {report.sitToStandScore}{' '}
                        <span className="text-sm font-sans text-slate-400">/ 10</span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Reflects functional lower-body strength and mobility.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Three Simple Habit Tips Per Weak Area */}
            <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047]">
                  Practical Next Habits
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] font-serif uppercase">
                  Simple Daily Focus Areas
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(weakAreas.length > 0 ? weakAreas : [report.weakest]).map((area) => (
                  <div key={area.key} className="p-5 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0a192f]">
                        {area.label}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#b89047]">
                        {area.score}/100
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {(HABIT_TIPS[area.key] || []).map((tip, tidx) => (
                        <li key={tidx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-[#b89047] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 7: "Areas to explore" — Capped at 2 Soft Product Suggestions */}
            {suggestedProducts.length > 0 && (
              <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047]">
                    Areas to Explore · Guidance
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] font-serif uppercase">
                    Complementary Biohacker&apos;s Fuel Options
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Soft nutritional suggestions based on areas below 60 (capped at 2 suggestions).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {suggestedProducts.map((item, idx) => {
                    const prod = item.product;
                    const pricing = prod ? getProductPricing(prod) : null;
                    const imgUrl = prod?.image_url
                      ? prod.image_url.startsWith('http')
                        ? prod.image_url
                        : `${API_BASE_URL}admin/${prod.image_url}`
                      : null;

                    return (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 flex flex-col justify-between gap-4"
                      >
                        <div className="flex gap-4 items-start">
                          {imgUrl ? (
                            <div className="w-20 h-20 rounded-xl bg-white border border-[#0a192f]/10 p-2 shrink-0 flex items-center justify-center">
                              <img src={imgUrl} alt={item.name} className="max-h-full max-w-full object-contain" />
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-xl bg-[#0a192f] text-[#b89047] shrink-0 flex items-center justify-center">
                              <Sun size={22} />
                            </div>
                          )}
                          <div className="space-y-1 min-w-0">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-[#b89047]">
                              For {item.area}
                            </span>
                            <h4 className="text-sm font-extrabold text-[#0a192f] leading-snug">
                              {prod ? prod.name : item.name}
                            </h4>
                            <p className="text-xs text-slate-600">{item.safeFraming}</p>
                            {pricing && (
                              <div className="flex items-baseline gap-2 pt-1">
                                <span className="text-xs font-extrabold text-[#0a192f]">
                                  ₹{pricing.sellingPrice.toLocaleString('en-IN')}
                                </span>
                                {pricing.hasDiscount && (
                                  <>
                                    <span className="text-[10px] text-slate-400 line-through">
                                      ₹{pricing.mrp.toLocaleString('en-IN')}
                                    </span>
                                    <span className="text-[9px] font-bold text-[#b89047]">
                                      {pricing.discountPercent}% OFF
                                    </span>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {prod ? (
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => addToCart(prod, 1)}
                              className="flex-1 bg-[#0a192f] hover:bg-[#b89047] text-white hover:text-[#071324] py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <ShoppingBag size={12} /> Add to Cart
                            </button>
                            <Link
                              to={`/product/${prod.slug}`}
                              className="px-4 py-2.5 rounded-xl border border-[#0a192f]/15 text-[10px] font-bold uppercase tracking-wider text-[#0a192f] hover:border-[#b89047] no-underline flex items-center"
                            >
                              Details
                            </Link>
                          </div>
                        ) : (
                          <Link
                            to="/science"
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#0a192f]/15 text-[10px] font-bold uppercase tracking-wider text-[#0a192f] hover:border-[#b89047] no-underline"
                          >
                            <FlaskConical size={12} /> View Ingredient Science
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 6: Optional Lab Report Tier */}
            <div className="bg-white border border-[#0a192f]/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#b89047] flex items-center gap-1.5">
                    <ClipboardList size={12} /> Optional Deeper View
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0a192f] font-serif uppercase">
                    Add Your Latest Lab Report
                  </h3>
                  <p className="text-xs text-slate-500">
                    Compare recent blood markers against standard adult reference ranges.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLabTier(!showLabTier)}
                  className="px-5 py-2.5 rounded-xl bg-[#0a192f] text-white text-xs font-bold uppercase tracking-wider cursor-pointer self-start sm:self-auto"
                >
                  {showLabTier ? 'Hide Lab Inputs' : 'Enter Lab Values'}
                </button>
              </div>

              {showLabTier && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                  {LAB_MARKERS.map((marker) => {
                    const raw = labInputs[marker.id] ?? '';
                    const num = parseFloat(raw);
                    const hasVal = raw !== '' && !isNaN(num);
                    const inRange = hasVal ? marker.check(num) : null;

                    return (
                      <div key={marker.id} className="p-4 rounded-2xl bg-[#faf9f6] border border-[#0a192f]/10 space-y-2">
                        <label className="text-xs font-bold text-[#0a192f] block">
                          {marker.label} <span className="text-slate-400">({marker.unit})</span>
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          placeholder={marker.placeholder}
                          value={raw}
                          onChange={(e) => setLabInputs({ ...labInputs, [marker.id]: e.target.value })}
                          className="w-full bg-white border border-[#0a192f]/15 rounded-xl px-3 py-2 text-xs font-bold text-[#0a192f] outline-none focus:border-[#b89047]"
                        />
                        <div className="text-[10px] text-slate-500">
                          Reference: <strong className="text-[#0a192f]">{marker.rangeLabel}</strong>
                        </div>
                        {hasVal && (
                          <div
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${
                              inRange
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            {inRange ? 'Within range' : 'Outside range — discuss with your doctor'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Disclaimer & Retake */}
            <div className="text-center space-y-4 pb-8">
              <p className="text-xs text-slate-500 font-medium">{COMPLIANCE_LINE}</p>
              <button
                type="button"
                onClick={resetQuiz}
                className="text-xs font-bold uppercase tracking-widest text-[#0a192f] hover:text-[#b89047] border-b border-[#0a192f]/20 pb-1 cursor-pointer"
              >
                Retake Longevity Score Quiz
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BiohackingQuiz;
