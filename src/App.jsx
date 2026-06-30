import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import BackgroundCanvas from './components/BackgroundCanvas.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Portfolio from './components/Portfolio.jsx';
import Services from './components/Services.jsx';
import Timeline from './components/Timeline.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import InstagramSection from './components/InstagramSection.jsx';
import NextPageCTA from './components/NextPageCTA.jsx';
import HomeDetails from './components/HomeDetails.jsx';
import FeaturedCarousel from './components/FeaturedCarousel.jsx';
import BrandMarquee from './components/BrandMarquee.jsx';

const hashToPage = {
  '#hero': 'home',
  '#work': 'work',
  '#services': 'services',
  '#about': 'about',
  '#contact': 'contact'
};

const pageToHash = {
  home: '#hero',
  work: '#work',
  services: '#services',
  about: '#about',
  contact: '#contact'
};

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [lightboxVideo, setLightboxVideo] = useState(null);
  const lenisRef = useRef(null);

  // Update current page from URL hash when the page loads
  useEffect(() => {
    const loadPageFromHash = () => {
      const hash = window.location.hash.toLowerCase();
      setCurrentPage(hashToPage[hash] || 'home');
    };

    loadPageFromHash();
    window.addEventListener('hashchange', loadPageFromHash);
    return () => window.removeEventListener('hashchange', loadPageFromHash);
  }, []);

  // Keep URL hash in sync with current page state
  useEffect(() => {
    const desiredHash = pageToHash[currentPage] || '#hero';
    if (window.location.hash !== desiredHash) {
      window.history.replaceState(null, '', desiredHash);
    }
  }, [currentPage]);

  // Global background drifting particles setup
  const particles = React.useMemo(() => {
    return Array.from({ length: 16 }).map(() => {
      const left = Math.random() * 100;
      const duration = 8 + Math.random() * 10;
      const delay = Math.random() * 10;
      const drift = (Math.random() * 60 - 30) + 'px';
      return { left, duration, delay, drift };
    });
  }, []);

  // Global cursor-reactive glow tracking
  const [glowActive, setGlowActive] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const mousePosRef = useRef({ x: 0, y: 0 });
  const curPosRef = useRef({ x: 0, y: 0 });

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [currentPage]);

  // Initialize Lenis Smooth Scrolling
  useEffect(() => {
    if (!loaded) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loaded]);

  // Sync cursor reactive glow position
  useEffect(() => {
    if (!loaded) return;
    let rafId;
    const updateGlow = () => {
      curPosRef.current.x += (mousePosRef.current.x - curPosRef.current.x) * 0.12;
      curPosRef.current.y += (mousePosRef.current.y - curPosRef.current.y) * 0.12;
      setGlowPos({ x: curPosRef.current.x, y: curPosRef.current.y });
      rafId = requestAnimationFrame(updateGlow);
    };
    rafId = requestAnimationFrame(updateGlow);
    return () => cancelAnimationFrame(rafId);
  }, [loaded]);

  const handleMouseMoveGlow = (e) => {
    mousePosRef.current.x = e.clientX;
    mousePosRef.current.y = e.clientY;
  };

  const handleMouseEnterGlow = () => setGlowActive(true);
  const handleMouseLeaveGlow = () => setGlowActive(false);

  const handleOpenLightbox = (videoUrl) => {
    setLightboxVideo(videoUrl);
  };

  const handleCloseLightbox = () => {
    setLightboxVideo(null);
  };

  return (
    <>
      {/* 1. Loader screen */}
      {!loaded ? (
        <Preloader onComplete={() => setLoaded(true)} />
      ) : (
        /* 2. Main Site content */
        <div
          onMouseMove={handleMouseMoveGlow}
          onMouseEnter={handleMouseEnterGlow}
          onMouseLeave={handleMouseLeaveGlow}
          className="relative min-h-screen"
        >
          {/* Custom Snapping Cursor */}
          <CustomCursor currentPage={currentPage} />

          {/* Mouse-reactive Ambient Particle Background */}
          <BackgroundCanvas />

          {/* 2. GOLD GLOW BLOBS */}
          <div className="glow-blob-wrap">
            <span className="glow-blob blob-a"></span>
            <span className="glow-blob blob-b"></span>
            <span className="glow-blob blob-c"></span>
          </div>

          {/* 3. EDITORIAL GRID LINES */}
          <div className="grid-lines" />

          {/* 4. FLOATING GOLD PARTICLES */}
          <div className="particle-field hidden md:block">
            {particles.map((p, idx) => (
              <span
                key={idx}
                className="particle"
                style={{
                  left: `${p.left}%`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  '--drift': p.drift
                }}
              />
            ))}
          </div>

          {/* 5. CURSOR-REACTIVE GLOW */}
          <div
            className={`cursor-glow hidden md:block ${glowActive ? 'active' : ''}`}
            style={{
              left: `${glowPos.x}px`,
              top: `${glowPos.y}px`,
              position: 'fixed'
            }}
          />

          {/* Film Grain Texture Overlay */}
          <div className="grain-overlay">
            <svg xmlns="http://www.w3.org/2000/svg">
              <filter id="grainFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#grainFilter)" />
            </svg>
          </div>

          {/* Header Navbar */}
          <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

          {/* Page Elements */}
          <main key={currentPage} className={`min-h-[70vh] animate-fade-in-up ${currentPage === 'home' ? '' : 'pt-28 md:pt-32 pb-12'}`}>
            {currentPage === 'home' && (
              <>
                <Hero onOpenLightbox={handleOpenLightbox} />
                <FeaturedCarousel onOpenLightbox={handleOpenLightbox} />
                <Stats />
                <HomeDetails />
                <BrandMarquee />
                <Testimonials />
              </>
            )}
            {currentPage === 'work' && (
              <>
                <InstagramSection />
                <Portfolio onOpenLightbox={handleOpenLightbox} />
              </>
            )}
            {currentPage === 'services' && <Services />}
            {currentPage === 'about' && <Timeline />}
            {currentPage === 'contact' && <Contact />}
            <NextPageCTA currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </main>

          {/* Footer */}
          <Footer setCurrentPage={setCurrentPage} />

          {/* Premium Video Lightbox Overlay */}
          {lightboxVideo && (
            <div
              onClick={handleCloseLightbox}
              className="fixed inset-0 bg-bg/95 flex items-center justify-center z-[9999] p-4 cursor-pointer transition-opacity duration-300"
            >
              <button
                onClick={handleCloseLightbox}
                className="absolute top-6 right-8 text-offwhite hover:text-gold text-5xl font-light cursor-pointer"
                aria-label="Close Lightbox"
              >
                &times;
              </button>
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl aspect-video bg-black border border-gold/20 rounded-xl overflow-hidden shadow-gold-glow cursor-default"
              >
                <video src={encodeURI(lightboxVideo)} controls autoPlay preload="auto" className="w-full h-full object-contain" />
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
