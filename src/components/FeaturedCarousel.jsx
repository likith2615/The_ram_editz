import React, { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import portfolioItemsData from '../data/portfolioItems';

export default function FeaturedCarousel({ onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const slidesRef = useRef(null);

  const carouselSlides = portfolioItemsData.map((item) => ({
    title: item.title,
    category:
      item.category === 'reels'
        ? 'Reels & Shorts'
        : item.category === 'music'
        ? 'Music Video'
        : 'Brand Film',
    videoUrl: item.src,
  }));

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, carouselSlides.length]);

  useEffect(() => {
    const container = slidesRef.current;
    if (!container) return;

    anime({
      targets: container,
      translateX: `-${activeIndex * 100}%`,
      duration: 700,
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, [activeIndex]);

  const handleVideoHoverStart = (event) => {
    const video = event.currentTarget.querySelector('video');
    if (video) video.play().catch(() => {});
  };

  const handleVideoHoverEnd = (event) => {
    const video = event.currentTarget.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const getVideoMimeType = (url) => {
    if (url.endsWith('.mp4')) return 'video/mp4';
    if (url.endsWith('.webm')) return 'video/webm';
    return 'video/mp4';
  };

  const encodeVideoUrl = (url) => encodeURI(url);

  return (
    <section
      className="py-16 w-full bg-transparent overflow-hidden relative z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
              Curated Showcase
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-offwhite tracking-wider uppercase">
              Featured Work
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {carouselSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-10 h-1.5 transition-all duration-300 rounded-full ${
                  idx === activeIndex ? 'bg-gold w-16' : 'bg-gold/30 hover:bg-gold/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden w-full rounded-2xl border border-gold/15 bg-card/40 backdrop-blur-md">
          <div ref={slidesRef} className="flex w-full transition-transform duration-500 ease-out">
            {carouselSlides.map((slide, idx) => (
              <div
                key={idx}
                className="w-full flex-shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 items-center"
              >
                <div className="lg:col-span-5 flex justify-center">
                  <div
                    onMouseEnter={handleVideoHoverStart}
                    onMouseLeave={handleVideoHoverEnd}
                    onClick={() => onOpenLightbox(slide.videoUrl)}
                    className="relative w-[220px] md:w-[260px] aspect-[9/16] border border-gold/15 rounded-xl overflow-hidden shadow-gold-glow cursor-pointer group bg-black"
                  >
                    <video
                      className="w-full h-full object-cover pointer-events-none"
                      loop
                      muted
                      autoPlay
                      playsInline
                      preload="auto"
                    >
                      <source src={encodeVideoUrl(slide.videoUrl)} type={getVideoMimeType(slide.videoUrl)} />
                    </video>
                    <div className="absolute inset-0 bg-bg/40 flex items-center justify-center group-hover:bg-bg/20 transition-colors">
                      <span className="w-16 h-16 rounded-full border border-gold bg-bg/60 backdrop-blur-sm flex items-center justify-center text-gold text-xl group-hover:scale-110 transition-transform duration-300">
                        <i className="fa-solid fa-play ml-1"></i>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center text-left">
                  <span className="font-sub text-xs text-gold tracking-widest font-bold block mb-4 uppercase">
                    ★ {slide.category}
                  </span>
                  <h3 className="font-display text-3xl md:text-5xl text-offwhite uppercase tracking-wider mb-6">
                    {slide.title}
                  </h3>
                  <p className="font-body text-sm text-muted leading-relaxed mb-8">
                    An editing layout built to capture viewers immediately, using rhythm-locked cutting, seamless visual ramps, and premium sound design.
                  </p>
                  <div>
                    <button
                      onClick={() => onOpenLightbox(slide.videoUrl)}
                      className="btn btn-filled bg-gold text-bg py-3 px-6 font-sub text-xs uppercase tracking-widest hover:bg-gold/90 transition-all flex items-center gap-2"
                    >
                      Play Reel <i className="fa-solid fa-circle-play text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
