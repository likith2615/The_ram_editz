import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function Timeline() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const stepsRef = useRef([]);

  const processSteps = [
    {
      num: '01',
      title: 'Discovery',
      desc: 'We analyze your creative brief, reference edits, platform target parameters, and key hook angles.',
      icon: 'fa-magnifying-glass',
    },
    {
      num: '02',
      title: 'Script & Flow',
      desc: 'Establish layout story boards, visual transitions, dialogue pacing checkpoints, and narrative arches.',
      icon: 'fa-file-lines',
    },
    {
      num: '03',
      title: 'Assembly',
      desc: 'Compile initial rough drafts, multi-angle syncs, velocity ramping, and custom transitions.',
      icon: 'fa-layer-group',
    },
    {
      num: '04',
      title: 'Color & Audio',
      desc: 'Color grade in DaVinci Resolve, apply foley sound effects, sound mixes, and EQ filters.',
      icon: 'fa-palette',
    },
    {
      num: '05',
      title: 'Delivery',
      desc: 'Render high-resolution visual deliverables, compressed codecs, and optimal ratios (9:16, 16:9).',
      icon: 'fa-paper-plane',
    },
  ];

  useEffect(() => {
    // 1. Scroll dynamic line drawing
    const handleScroll = () => {
      const container = containerRef.current;
      const path = pathRef.current;
      if (!container || !path) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const start = rect.top - viewportHeight / 2;
      const total = rect.height;
      const progress = Math.max(0, Math.min(1, -start / total));

      const pathLength = path.getTotalLength();
      path.style.strokeDasharray = `${pathLength}`;
      path.style.strokeDashoffset = `${pathLength - progress * pathLength}`;
    };

    // 2. IntersectionObserver to trigger steps animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepEl = entry.target;
            const node = stepEl.querySelector('.timeline-node');
            const content = stepEl.querySelector('.timeline-content');
            const isReverse = stepEl.dataset.reverse === 'true';

            anime.timeline()
              .add({
                targets: node,
                opacity: [0, 1],
                scale: [0.3, 1],
                boxShadow: ['0 0 0px rgba(201,168,76,0)', '0 0 20px rgba(201,168,76,0.6)'],
                duration: 600,
                easing: 'easeOutBack'
              })
              .add({
                targets: content,
                opacity: [0, 1],
                translateX: [isReverse ? 40 : -40, 0],
                duration: 800,
                easing: 'easeOutExpo'
              }, '-=400');

            observer.unobserve(stepEl);
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -50px 0px' }
    );

    window.addEventListener('scroll', handleScroll);
    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-12 w-full bg-transparent overflow-hidden">
      <div className="container mx-auto px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Our Method
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl text-offwhite tracking-wider uppercase mb-4">
            Creative Process
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Timeline body */}
        <div className="relative max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Vertical Connecting SVG path */}
          <div className="absolute left-[35px] lg:left-1/2 lg:-translate-x-1/2 w-1.5 h-full -z-10">
            <svg className="w-full h-full" viewBox="0 0 6 1000" preserveAspectRatio="none">
              {/* Background Guide Line */}
              <line x1="3" y1="0" x2="3" y2="1000" className="stroke-white/5" strokeWidth="2" />
              {/* Animated Progress Stroke Line */}
              <path
                ref={pathRef}
                d="M 3 0 L 3 1000"
                className="stroke-gold fill-none"
                strokeWidth="3.5"
                style={{ strokeLinecap: 'round' }}
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="w-full flex flex-col gap-16 lg:gap-20">
            {processSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  ref={(el) => (stepsRef.current[idx] = el)}
                  data-reverse={!isEven ? 'true' : 'false'}
                  className="flex flex-row items-start lg:items-center w-full relative"
                >
                  {/* ─── Desktop Layout: Zigzag ─── */}

                  {/* Left content (even steps) or left spacer (odd steps) */}
                  <div className={`hidden lg:block lg:w-[calc(50%-38px)] ${isEven ? '' : ''}`}>
                    {isEven ? (
                      <div className="timeline-content opacity-0 pr-10 text-right">
                        <div className="glass-panel py-7 px-7 rounded-xl border border-white/5 hover:border-gold/15 hover:shadow-gold transition-all duration-300 inline-block text-right">
                          <span className="font-display text-3xl text-gold/30 tracking-widest block mb-2">
                            {step.num}
                          </span>
                          <h3 className="font-sub text-xl font-bold uppercase tracking-wider text-offwhite mb-2">
                            {step.title}
                          </h3>
                          <p className="font-body text-sm text-muted leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div /> /* spacer */
                    )}
                  </div>

                  {/* Center Circle Node */}
                  <div className="absolute left-[35px] lg:left-1/2 -translate-x-1/2 w-[76px] h-[76px] flex items-center justify-center z-10">
                    <div className="timeline-node w-12 h-12 rounded-full border-2 border-gold bg-bg flex items-center justify-center text-gold text-lg opacity-0 transform scale-50">
                      <i className={`fa-solid ${step.icon}`}></i>
                    </div>
                  </div>

                  {/* Right content (odd steps) or right spacer (even steps) */}
                  <div className={`hidden lg:block lg:w-[calc(50%-38px)] lg:ml-auto`}>
                    {!isEven ? (
                      <div className="timeline-content opacity-0 pl-10 text-left">
                        <div className="glass-panel py-7 px-7 rounded-xl border border-white/5 hover:border-gold/15 hover:shadow-gold transition-all duration-300 inline-block text-left">
                          <span className="font-display text-3xl text-gold/30 tracking-widest block mb-2">
                            {step.num}
                          </span>
                          <h3 className="font-sub text-xl font-bold uppercase tracking-wider text-offwhite mb-2">
                            {step.title}
                          </h3>
                          <p className="font-body text-sm text-muted leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div /> /* spacer */
                    )}
                  </div>

                  {/* ─── Mobile Layout: Single Column ─── */}
                  <div className="lg:hidden w-[calc(100%-80px)] ml-[80px]">
                    <div className="timeline-content opacity-0">
                      <div className="glass-panel py-6 px-6 rounded-xl border border-white/5 hover:border-gold/15 hover:shadow-gold transition-all duration-300">
                        <span className="font-display text-3xl text-gold/30 tracking-widest block mb-2">
                          {step.num}
                        </span>
                        <h3 className="font-sub text-lg font-bold uppercase tracking-wider text-offwhite mb-2">
                          {step.title}
                        </h3>
                        <p className="font-body text-sm text-muted leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Creative Philosophy Statement */}
        <div className="mt-16 pt-12 border-t border-white/5 text-center max-w-2xl mx-auto">
          <h3 className="font-display text-3xl text-gold uppercase tracking-wider mb-4">
            Narrative-First Philosophy
          </h3>
          <p className="font-body text-sm text-muted leading-relaxed mb-6">
            We believe that visual style means nothing without narrative direction. Whether editing a 15-second mobile hook or a 2-minute brand cinema piece, our primary focus is building an emotional arc that resonates, supported by beat-synchronized audio textures and pristine grading.
          </p>
          <div className="w-12 h-[1px] bg-gold/30 mx-auto" />
        </div>
      </div>
    </section>
  );
}
