import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import portfolioItemsData from '../data/portfolioItems';

export default function Portfolio({ onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const sectionRef = useRef(null);

  const [portfolioItems] = useState(portfolioItemsData);

  // Load Instagram embed SDK dynamically
  useEffect(() => {
    if (!document.querySelector('script[src*="instagram.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Re-process Instagram embeds when filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [filter]);

  // Entrance animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '.portfolio-card-wrap',
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 700,
              easing: 'easeOutExpo',
              delay: anime.stagger(80),
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleFilterChange = (cat) => {
    setFilter(cat);
    setTimeout(() => {
      anime({
        targets: '.portfolio-card-wrap',
        opacity: [0, 1],
        scale: [0.95, 1],
        duration: 500,
        easing: 'easeOutExpo',
        delay: anime.stagger(50),
      });
    }, 50);
  };

  const handleVideoHoverStart = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) video.play().catch(() => {});
  };

  const handleVideoHoverEnd = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) { video.pause(); video.currentTime = 0; }
  };

  const filteredItems = portfolioItems.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <section id="portfolio" ref={sectionRef} className="py-12 w-full bg-transparent overflow-hidden relative">
      <div className="container mx-auto px-8">

        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Our Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-offwhite tracking-wider uppercase mb-4">
            Selected Work
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-6 md:gap-8 mb-10 flex-wrap">
          {['all', 'reels', 'brand'].map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`font-sub text-sm uppercase tracking-widest relative py-1 transition-colors duration-300 hover:text-gold min-h-[44px] min-w-[44px] ${
                filter === cat ? 'text-gold' : 'text-muted'
              }`}
            >
              {cat}
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-300 ${
                  filter === cat ? 'w-full' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="portfolio-card-wrap w-full rounded-xl overflow-hidden"
            >
                <div
                  onMouseEnter={handleVideoHoverStart}
                  onMouseLeave={handleVideoHoverEnd}
                  onClick={() => onOpenLightbox(item.src)}
                  className="relative group aspect-[4/5] rounded-xl overflow-hidden glass-panel border border-white/5 hover:border-gold/30 hover:shadow-gold-glow cursor-pointer transition-all duration-500"
                >
                  <video
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                    loop muted autoPlay playsInline preload="auto"
                    src={encodeURI(item.src)}
                  />

                  {/* Hover Overlay — identical on every card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="font-sub text-xs text-gold tracking-widest uppercase block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-display text-xl lg:text-2xl text-offwhite tracking-wider uppercase mb-3">
                      {item.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.tools.map((t, i) => (
                        <span key={i} className="text-[10px] font-sub font-bold tracking-wider text-gold bg-gold/10 border border-gold/25 py-0.5 px-2.5 rounded-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Centered Play Icon ─── */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gold rounded-full flex items-center justify-center text-bg opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-gold pointer-events-none">
                    <i className="fa-solid fa-play ml-0.5 text-sm"></i>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
