// src/components/CylinderCarousel.jsx
import { useState, useEffect, useRef } from 'react';

export default function CylinderCarousel() {
  const cards = [
    { video: '/videos/video1.mp4', title: 'Pure Energy' },
    { video: '/videos/video2.mp4', title: "Biohacker's Power" },
    { video: '/videos/video3.mp4', title: 'Unleashed' },
    { video: '/videos/video4.mp4', title: 'Focus' },
    { video: '/videos/video5.mp4', title: 'Endurance' },
    { video: '/videos/video3.mp4', title: 'Recovery' },
  ];

  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [radius, setRadius] = useState(360);
  const startX = useRef(0);
  const currentRot = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 420) setRadius(170);
      else if (window.innerWidth < 640) setRadius(200);
      else if (window.innerWidth < 768) setRadius(240);
      else setRadius(360);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isDragging || isHovered) return undefined;
    const interval = setInterval(() => {
      setRotation((prev) => prev - 360 / cards.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isDragging, isHovered, cards.length]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startX.current = e.clientX || (e.touches && e.touches[0].clientX);
    currentRot.current = rotation;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const delta = clientX - startX.current;
    setRotation(currentRot.current + delta * 0.4);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    const snapAngle = 360 / cards.length;
    const snappedRotation = Math.round(rotation / snapAngle) * snapAngle;
    setRotation(snappedRotation);
  };

  return (
    <section className="relative min-h-[460px] md:min-h-[680px] w-full overflow-hidden bg-[#F2F6FB] text-[#111827] flex flex-col items-center justify-center py-14 sm:py-20 border-y border-[#DCE5F2]">
      {/* Subtle Light Mineral Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,80,162,0.06),transparent_68%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center w-full">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-10 space-y-2">
          <div className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E50A2]">
            <span className="w-5 h-[1px] bg-[#1E50A2]" />
            <span>Cellular Energy in Motion</span>
            <span className="w-5 h-[1px] bg-[#1E50A2]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111827] tracking-tight">
            Biohacker&apos;s Protocols
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] font-normal max-w-md mx-auto leading-relaxed">
            Drag or swipe horizontally to cycle through active daily recovery states.
          </p>
        </div>

        {/* 3D Scene */}
        <div
          className="relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none h-[280px] sm:h-[340px] md:h-[460px] w-full"
          style={{ perspective: '1100px', transformStyle: 'preserve-3d' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${rotation}deg)`,
              transition: isDragging ? 'none' : 'transform 1.1s cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
          >
            {cards.map((card, index) => {
              const angle = index * (360 / cards.length);
              const normalizedRotation = ((rotation % 360) + 360) % 360;
              const cardGlobalAngle = (((angle + normalizedRotation) % 360) + 360) % 360;
              const distanceFromFront = Math.min(cardGlobalAngle, 360 - cardGlobalAngle);
              const isFront = distanceFromFront < 30;

              return (
                <div
                  key={index}
                  onMouseEnter={() => {
                    if (isFront) setIsHovered(true);
                  }}
                  onMouseLeave={() => setIsHovered(false)}
                  className="absolute top-1/2 left-1/2 -mt-24 sm:-mt-32 md:-mt-40 -ml-16 sm:-ml-24 md:-ml-28 h-48 sm:h-64 md:h-80 w-32 sm:w-48 md:w-56 rounded-2xl md:rounded-3xl overflow-hidden bg-white"
                  style={{
                    transition: isDragging ? 'none' : 'all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    transform: `rotateY(${angle}deg) translateZ(${radius}px) scale(${isFront ? 1.05 : 0.92})`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    opacity: isFront ? 1 : Math.max(0.45, 1 - distanceFromFront / 190),
                    filter: isFront
                      ? 'brightness(1) blur(0px)'
                      : `brightness(${Math.max(0.75, 1 - distanceFromFront / 160)}) blur(${distanceFromFront / 75}px)`,
                    boxShadow: isFront
                      ? '0 20px 45px rgba(30,80,162,0.18), 0 8px 20px rgba(17,24,39,0.12)'
                      : '0 8px 22px rgba(17,24,39,0.08)',
                    border: isFront ? '2px solid #1E50A2' : '1px solid #D4E0F0',
                  }}
                >
                  <video
                    src={card.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/15 to-transparent transition-opacity duration-500 ${
                      isFront ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                  <div
                    className={`absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 transition-all duration-500 ${
                      isFront ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <div
                      className={`h-[2px] bg-[#B89047] mb-1.5 rounded-full transition-all duration-500 ${
                        isFront ? 'w-8' : 'w-2'
                      }`}
                    />
                    <h3 className="text-xs sm:text-base md:text-lg font-serif font-semibold tracking-wide text-white">
                      {card.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
