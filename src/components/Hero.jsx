// src/components/Hero.jsx
import { API_BASE_URL } from '../config';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Pause, Play, Zap, FlaskConical, Stethoscope, Layers } from 'lucide-react';
import heroFlatlay from '../assets/generated/hero-flatlay.jpg';
import heroEditorial from '../assets/generated/hero-editorial.jpg';

const HERO_CACHE_KEY = 'biohackers_hero_data_v1';
const FALLBACK_VIDEO =
  'https://api.biohackersfuel.com/backendDR/assets/videos/banner/1796730543_293082%20(1).mp4';
const SLIDE_DURATION_MS = 6500;

const readCachedHero = () => {
  try {
    const raw = localStorage.getItem(HERO_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const Hero = () => {
  const [heroData, setHeroData] = useState(() => readCachedHero());
  const [loading, setLoading] = useState(() => !readCachedHero());
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoContainerRef = useRef(null);

  useEffect(() => {
    let active = true;

    const applyHeroResponse = (data) => {
      if (!active) return;
      if (data?.status === 'success' && data?.data) {
        setHeroData(data.data);
        try {
          localStorage.setItem(HERO_CACHE_KEY, JSON.stringify(data.data));
        } catch {
          // Ignore quota errors
        }
      }
      setLoading(false);
    };

    const usesDefaultApi = API_BASE_URL.startsWith('https://api.biohackersfuel.com/');
    const heroPromise =
      usesDefaultApi && typeof window !== 'undefined' && window.__heroDataPromise
        ? window.__heroDataPromise
        : fetch(API_BASE_URL + 'api/hero.php').then((res) => res.json());

    heroPromise
      .then((data) => {
        if (data) applyHeroResponse(data);
        else {
          return fetch(API_BASE_URL + 'api/hero.php')
            .then((res) => res.json())
            .then(applyHeroResponse);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const videoSource = heroData?.video || (!loading ? FALLBACK_VIDEO : '');
  const safeVideoSrc = videoSource ? encodeURI(decodeURI(videoSource)).replace(/"/g, '&quot;') : '';

  // Auto-advance hero slider (pauses when paused)
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Mobile & iOS autoplay trigger when Slide 3 (Video) is active
  useEffect(() => {
    if (activeSlide !== 2 || !safeVideoSrc) return;
    const container = videoContainerRef.current;
    const videoEl = container?.querySelector('video');
    if (!videoEl) return;

    videoEl.setAttribute('muted', '');
    videoEl.setAttribute('playsinline', '');
    videoEl.setAttribute('webkit-playsinline', 'true');
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.controls = false;

    const tryPlay = () => {
      if (videoEl.paused) {
        const p = videoEl.play();
        if (p !== undefined) p.catch(() => {});
      }
    };
    tryPlay();
    videoEl.addEventListener('canplay', tryPlay);
    return () => videoEl.removeEventListener('canplay', tryPlay);
  }, [activeSlide, safeVideoSrc]);

  const slides = [
    {
      id: 'flatlay',
      tabLabel: '01 FORMULATIONS',
      eyebrow: 'SCIENCE-BACKED CELLULAR LONGEVITY',
      title: 'Optimize your health with proven, science-based formulas',
      subtitle:
        'Explore liposomal antioxidants, chelated minerals, and clinician-guided protocols crafted for daily vitality and healthy ageing.',
      primaryText: 'Shop Now',
      primaryLink: '/shop',
      secondaryText: 'Take Longevity Quiz',
      secondaryLink: '/quiz',
      align: 'center',
      image: heroFlatlay,
    },
    {
      id: 'editorial',
      tabLabel: '02 DAILY PROTOCOL',
      eyebrow: 'BOARD-LED LONGEVITY • CLEAN BIOAVAILABILITY',
      title: 'Longevity, layered by Biohacker’s Fuel',
      subtitle:
        'From oxidative stress protection to restorative sleep and endurance — targeted molecules absorbed where cells need them most.',
      primaryText: 'Shop the Range',
      primaryLink: '/shop',
      secondaryText: 'View Science Hub',
      secondaryLink: '/science',
      align: 'left',
      image: heroEditorial,
    },
    {
      id: 'motion',
      tabLabel: '03 LAB IN MOTION',
      eyebrow: 'HPLC VERIFIED • THIRD-PARTY TESTED',
      title: heroData?.title || 'Engineered for cellular performance',
      subtitle:
        heroData?.subtitle ||
        'Every formulation combines clinically studied active dosages with pharmaceutical-grade encapsulation.',
      primaryText: 'Explore Programs',
      primaryLink: '/longevity-programs',
      secondaryText: 'Consult Doctors',
      secondaryLink: '/doctor/join',
      align: 'left',
      isVideo: true,
    },
  ];

  const current = slides[activeSlide];

  const heroVideoMarkup = safeVideoSrc
    ? `<video autoplay loop muted playsinline webkit-playsinline="true" preload="auto" disablepictureinpicture class="hero-bg-video w-full h-full object-cover"><source src="${safeVideoSrc}" type="video/mp4" /></video>`
    : '';

  const pathways = [
    { index: '01', title: 'Longevity Quiz', subtitle: 'Assess Wellness Score', path: '/quiz', icon: <Zap size={16} /> },
    { index: '02', title: 'Science Hub', subtitle: 'Clinical Studies & COA', path: '/science', icon: <FlaskConical size={16} /> },
    { index: '03', title: 'Advisory Board', subtitle: 'Partner Clinics', path: '/doctor/join', icon: <Stethoscope size={16} /> },
    { index: '04', title: 'All Formulas', subtitle: 'Explore Supplement Range', path: '/shop', icon: <Layers size={16} /> },
  ];

  return (
    <>
      {/* FULL-BLEED CINEMATIC HERO SLIDER (xlongevity.in x layr.in) */}
      <section className="relative h-[82vh] min-h-[540px] max-h-[780px] w-full overflow-hidden bg-[#7398D1]">
        {/* Animated Background Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {current.isVideo && safeVideoSrc ? (
              <div
                ref={videoContainerRef}
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: heroVideoMarkup }}
              />
            ) : (
              <img
                src={current.image || heroFlatlay}
                alt={current.title}
                className="w-full h-full object-cover object-center"
              />
            )}

            {/* Contrast Scrim tailored per slide alignment */}
            {current.align === 'center' ? (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(35,64,118,0.42),rgba(20,38,72,0.22)_70%)]" />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-r from-[#122645]/82 via-[#18335E]/52 to-transparent" />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Hero Typography Overlay */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-center pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={
                current.align === 'center'
                  ? 'max-w-3xl mx-auto text-center space-y-5 sm:space-y-6'
                  : 'max-w-2xl text-left space-y-5 sm:space-y-6'
              }
            >
              <span className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-white/90 drop-shadow-xs">
                {current.eyebrow}
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.1rem] font-sans font-semibold text-white tracking-tight leading-[1.08] drop-shadow-md">
                {current.title}
              </h1>

              <p
                className={`text-sm sm:text-base md:text-lg text-white/92 font-normal leading-relaxed drop-shadow-xs ${
                  current.align === 'center' ? 'max-w-xl mx-auto' : 'max-w-lg'
                }`}
              >
                {current.subtitle}
              </p>

              <div
                className={`flex flex-wrap items-center gap-3.5 pt-2 ${
                  current.align === 'center' ? 'justify-center' : 'justify-start'
                }`}
              >
                <Link
                  to={current.primaryLink}
                  className="bg-white hover:bg-[#EBF2FC] text-[#111827] hover:text-[#1E50A2] font-semibold text-xs sm:text-sm px-7 sm:px-8 py-3.5 rounded-full shadow-xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2 no-underline"
                >
                  <span>{current.primaryText}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to={current.secondaryLink}
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/55 text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center no-underline"
                >
                  {current.secondaryText}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Indicator Tabs + Pause Toggle (layr.in inspired) */}
        <div className="absolute bottom-6 sm:bottom-8 left-0 right-0 z-20 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-8 flex-1 max-w-2xl">
              {slides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="text-left group cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] mb-2 truncate transition-colors ${
                        isActive ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      {slide.tabLabel}
                    </span>
                    <div className="h-[2px] w-full bg-white/30 rounded-full overflow-hidden">
                      {isActive ? (
                        <motion.div
                          key={`${activeSlide}-${isPaused}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPaused ? '35%' : '100%' }}
                          transition={{
                            duration: isPaused ? 0.3 : SLIDE_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                          className="h-full bg-white"
                        />
                      ) : (
                        <div className="h-full w-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slider' : 'Pause slider'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/50 bg-white/10 backdrop-blur-md text-white hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </section>

      {/* CLINICAL STANDARDS TRUST STRIP + PATHWAYS (Highseller inspired) */}
      <section className="bg-white border-b border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-b border-[#EFECE5] flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-8 text-[11px] font-semibold text-[#4B5563] text-center">
          <span className="uppercase tracking-[0.2em] text-[#94A3B8] text-[9.5px]">
            Clinical Standards
          </span>
          <span className="hidden sm:inline-block w-[1px] h-3.5 bg-[#E5E1D8]" />
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            <span className="inline-flex items-center gap-1.5 text-[#111827]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E50A2]" /> Third-Party HPLC Tested
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#111827]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E50A2]" /> Clean Liposomal Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#111827]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E50A2]" /> Board-Led Formulations
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#111827]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E50A2]" /> Express Pan-India Dispatch
            </span>
          </div>
        </div>
      </section>

      {/* CLINICAL PATHWAYS QUICK BAR */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E1D8] py-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {pathways.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group p-4 sm:p-5 rounded-2xl bg-white border border-[#E6E2D8] hover:border-[#1E50A2]/45 hover:shadow-md hover:shadow-[#1E50A2]/5 transition-all duration-300 flex items-center gap-3.5 no-underline"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF2FC] text-[#1E50A2] flex items-center justify-center shrink-0 group-hover:bg-[#1E50A2] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
                    {item.index}
                  </span>
                  <ArrowRight
                    size={12}
                    className="text-[#94A3B8] group-hover:text-[#1E50A2] group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h4 className="text-sm font-serif font-semibold text-[#111827] group-hover:text-[#1E50A2] transition-colors truncate mt-0.5">
                  {item.title}
                </h4>
                <p className="text-[10px] text-[#64748B] truncate font-medium">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;
