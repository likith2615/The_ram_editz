import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function Hero({ onOpenLightbox }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const videoCardRef = useRef(null);
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const totalSeconds = Math.floor(frame / 30);
      const f = frame % 30;
      const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const s = String(totalSeconds % 60).padStart(2, '0');
      const ff = String(f).padStart(2, '0');
      setTimecode(`${h}:${m}:${s}:${ff}`);
    }, 1000 / 30);

    return () => clearInterval(interval);
  }, []);

  // "Now Editing" live ticker cycle effect
  useEffect(() => {
    const editingProjects = [
      "Brand Film for a D2C Skincare Label",
      "Instagram Reel Series — Fashion Drop",
      "Wedding Highlight Cut",
      "Music Video — Independent Artist",
      "Product Launch Campaign Edit"
    ];
    let neIndex = 0;
    const rotateNowEditing = () => {
      const el = document.getElementById('nowEditingText');
      if (!el) return;
      anime({
        targets: el,
        opacity: [1, 0],
        duration: 300,
        easing: 'easeInQuad',
        complete: () => {
          neIndex = (neIndex + 1) % editingProjects.length;
          el.textContent = editingProjects[neIndex];
          anime({
            targets: el,
            opacity: [0, 1],
            duration: 400,
            easing: 'easeOutQuad'
          });
        }
      });
    };

    const tickerInterval = setInterval(rotateNowEditing, 4000);
    return () => clearInterval(tickerInterval);
  }, []);

  useEffect(() => {
    triggerHeroContentEntrance();
  }, []);

  const triggerHeroContentEntrance = () => {
    // Headline letter splitting
    const titleText = titleRef.current;
    if (titleText) {
      const text = titleText.textContent.trim();
      titleText.innerHTML = text.split('').map(char => {
        if (char === ' ') return '&nbsp;';
        return `<span class="hero-letter inline-block opacity-0">${char}</span>`;
      }).join('');
    }

    const tl = anime.timeline({
      easing: 'easeOutExpo'
    });

    // 1. Eyebrow Kicker
    tl.add({
      targets: '.hero-kicker',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600
    });

    // 2. Headline Letters
    if (titleText) {
      tl.add({
        targets: '.hero-letter',
        opacity: [0, 1],
        translateY: [40, 0],
        rotate: [15, 0],
        duration: 800,
        delay: anime.stagger(30)
      }, '-=400');
    }

    // 3. Subtitle
    tl.add({
      targets: subtitleRef.current,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 800
    }, '-=600');

    // 3.5. Now Editing Ticker
    tl.add({
      targets: '.now-editing',
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 600
    }, '-=600');

    // 4. Buttons
    tl.add({
      targets: buttonRef.current,
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 600,
      easing: 'easeOutBack'
    }, '-=600');

    // 5. Timecode
    tl.add({
      targets: '.hero-timecode',
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 600
    }, '-=200');

    // 6. Video Card Slide-in
    tl.add({
      targets: videoCardRef.current,
      opacity: [0, 1],
      translateX: [100, 0],
      rotateY: [-20, 0],
      duration: 1200
    }, '-=1000');

    // 7. Scroll Indicator
    tl.add({
      targets: '.scroll-indicator',
      opacity: [0, 1],
      duration: 800
    }, '-=300');
  };

  // Mouse Parallax & tilt effects
  const handleMouseMove = (e) => {
    const card = videoCardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Apply tilt rotation vectors
    const tiltX = (y / (rect.height / 2)) * -10;
    const tiltY = (x / (rect.width / 2)) * 10;

    anime({
      targets: card,
      rotateX: tiltX,
      rotateY: tiltY,
      translateZ: 15,
      duration: 200,
      easing: 'easeOutQuad'
    });
  };

  const handleMouseLeave = () => {
    const card = videoCardRef.current;
    if (!card) return;

    anime({
      targets: card,
      rotateX: 0,
      rotateY: 0,
      translateZ: 0,
      duration: 500,
      easing: 'easeOutQuad'
    });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-32 pb-8 overflow-hidden"
    >
      {/* Hero Content Layout */}
      <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10">
        
        {/* Text Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left relative min-h-[400px]">
          
          {/* Additional scattered orbit dots and rings */}
          <div className="hero-decor hidden md:block">
            <span className="orbit-dot dot-1"></span>
            <span className="orbit-dot dot-2"></span>
            <span className="orbit-dot dot-3"></span>
            <span className="orbit-ring ring-2"></span>
            <span className="orbit-ring ring-3"></span>
          </div>

          <div className="relative z-10 flex flex-col justify-center text-center lg:text-left">
            {/* Eyebrow kicker label */}
            <div className="hero-kicker opacity-0">
              <span className="kicker-dot"></span>
              <span className="kicker-text">EST. 2024 — VIDEO EDITING STUDIO</span>
            </div>

            <h1
              ref={titleRef}
              className="font-display text-5xl md:text-7xl lg:text-8xl text-offwhite leading-none tracking-tight mb-6"
            >
              WE MAKE BRANDS MOVE
            </h1>
            <p
              ref={subtitleRef}
              className="font-sub text-base md:text-xl lg:text-2xl text-gold tracking-[0.15em] uppercase mb-8 opacity-0"
            >
              Cinematic Reels · Brand Films · Visual Stories
            </p>

            {/* "Now Editing" live ticker */}
            <div className="now-editing opacity-0 flex items-center gap-2 mb-6 justify-center lg:justify-start">
              <span className="tc-dot">●</span>
              <span className="text-gold font-bold text-xs md:text-sm tracking-wider">CURRENTLY EDITING:</span>
              <span className="text-offwhite font-mono text-xs md:text-sm" id="nowEditingText">
                Brand Film for a D2C Skincare Label
              </span>
            </div>

            <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0">
              <a
                href="#portfolio"
                className="btn btn-filled bg-gold text-bg py-3.5 px-7 font-sub text-sm uppercase tracking-widest shadow-gold hover:bg-gold/90 transition-colors min-h-[44px] flex items-center justify-center"
              >
                See Our Work
              </a>
              <a
                href="#contact"
                className="btn btn-outline border-2 border-gold text-gold py-3.5 px-7 font-sub text-sm uppercase tracking-widest hover:bg-gold hover:text-bg transition-colors min-h-[44px] flex items-center justify-center"
              >
                Start a Project
              </a>
            </div>

            {/* Live timecode strip */}
            <div className="hero-timecode opacity-0">
              <span className="tc-dot">●</span>
              <span className="tc-label">REC</span>
              <span className="tc-time">{timecode}</span>
            </div>
          </div>
        </div>

        {/* Video Right Column */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          
          {/* Orbital shapes rotating in background */}
          <div className="absolute w-[320px] h-[320px] lg:w-[420px] lg:h-[420px] border border-gold/10 rounded-full animate-[spin_40s_linear_infinite]" />
          <div className="absolute w-[260px] h-[260px] lg:w-[360px] lg:h-[360px] border border-dashed border-gold/15 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
          
          {/* Floating Orbiting Gold Dots */}
          <div className="absolute w-3 h-3 bg-gold rounded-full blur-[1px] animate-[bounce_6s_ease-in-out_infinite]" style={{ top: '10%', left: '15%' }} />
          <div className="absolute w-2.5 h-2.5 bg-gold-amber rounded-full blur-[1px] animate-[bounce_8s_ease-in-out_infinite_reverse]" style={{ bottom: '15%', right: '20%' }} />

          {/* 3D Interactive Portrait Video Card */}
          <div
            ref={videoCardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-[240px] md:w-[280px] lg:w-[320px] aspect-[9/16] border-2 border-gold rounded-xl overflow-hidden shadow-gold-glow bg-card/60 backdrop-blur-md opacity-0 will-change-transform cursor-pointer"
            style={{ perspective: 1000 }}
          >
            <video
              className="w-full h-full object-cover pointer-events-none"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/assets/intro-video.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>

            {/* Premium Glow Overlay */}
            <button
              onClick={() => onOpenLightbox('/assets/intro-video.webm')}
              className="absolute inset-0 bg-bg/40 hover:bg-bg/25 flex items-center justify-center transition-colors group min-h-[44px]"
              aria-label="Play Showreel"
            >
              <span className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-gold bg-bg/60 backdrop-blur-sm flex items-center justify-center text-gold text-2xl group-hover:scale-110 transition-transform duration-300">
                <i className="fa-solid fa-play ml-1"></i>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 9. SCROLL INDICATOR */}
      <div className="scroll-indicator hidden md:flex">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
