import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function HomeDetails() {
  const containerRef = useRef(null);

  const pillars = [
    {
      title: 'Retention Hooks',
      num: '01',
      desc: 'We optimize the first 3 seconds of every video, using custom typographic overlays and visual sound design cues to guarantee high view retention.'
    },
    {
      title: 'Sound Design & Foley',
      num: '02',
      desc: 'Primal audio textures, stylized bass drops, and tempo-synchronized sound effects turn silent timelines into heavy cinematic experiences.'
    },
    {
      title: 'Color Authority',
      num: '03',
      desc: 'Graded in DaVinci Resolve with custom high-contrast look-up-tables (LUTs) engineered to stand out on mobile screens and high-resolution displays.'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '.pillar-card',
              opacity: [0, 1],
              translateY: [40, 0],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(120)
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="py-12 w-full bg-transparent overflow-hidden">
      <div className="container mx-auto px-8">
        {/* Section Header */}
        <div className="mb-10 text-center lg:text-left">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Our Pillars
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-offwhite tracking-wider uppercase mb-4">
            How We Tell Stories
          </h2>
          <p className="font-body text-sm text-muted max-w-xl">
            We don’t just slice footage. We build attention engines designed for modern digital consumption, blending pacing with visual prestige.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="pillar-card opacity-0 glass-panel p-8 rounded-xl border border-white/5 hover:border-gold/15 hover:shadow-gold transition-all duration-300 flex flex-col gap-4"
            >
              <div className="font-display text-4xl text-gold/20 tracking-wider">
                {pillar.num}
              </div>
              <h3 className="font-sub text-2xl font-bold uppercase tracking-wider text-offwhite">
                {pillar.title}
              </h3>
              <p className="font-body text-sm text-muted leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
