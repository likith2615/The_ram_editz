import React, { useRef } from 'react';
import anime from 'animejs';

export default function Services() {
  const cardsRef = useRef([]);

  const servicesData = [
    {
      title: 'Reels & Shorts',
      icon: 'fa-bolt',
      desc: 'High-impact speed cuts, dynamic audio syncing, and hook optimizations built specifically for maximum algorithm retention.',
      features: ['Viral Hook Optimization', 'Auto-Captions & Zooms', 'Sound Design Elements'],
      delayClass: 'animate-[float_5s_ease-in-out_infinite]',
    },
    {
      title: 'Brand Films',
      icon: 'fa-video',
      desc: 'Cinematic corporate movies, promotional campaigns, and high-fidelity commercials that frame corporate narratives with authority.',
      features: ['Scripting & Story boarding', 'Premium Color Grading', 'Kinetic Typography'],
      delayClass: 'animate-[float_6s_ease-in-out_infinite_1s]',
    },
    {
      title: 'Music Videos',
      icon: 'fa-music',
      desc: 'Beat-locked pacing, stylized visual filters, custom overlay transitions, and multicam sequences matching creative visual layouts.',
      features: ['Rhythm-Locked Cutting', 'Custom Glitch Transitions', 'DaVinci Lighting Enhancements'],
      delayClass: 'animate-[float_7s_ease-in-out_infinite_2s]',
    },
  ];

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const y = e.clientY - rect.top;  // y position within the element

    const tiltX = ((y - rect.height / 2) / (rect.height / 2)) * -12; // tilt max 12deg
    const tiltY = ((x - rect.width / 2) / (rect.width / 2)) * 12;

    // Shift radial mouse glow inside card
    const glow = card.querySelector('.card-mouse-glow');
    if (glow) {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = '1';
    }

    anime({
      targets: card,
      rotateX: tiltX,
      rotateY: tiltY,
      translateZ: 10,
      borderColor: 'rgba(201, 168, 76, 0.4)',
      boxShadow: '0 20px 40px rgba(201, 168, 76, 0.15)',
      duration: 150,
      easing: 'easeOutQuad',
    });
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const glow = card.querySelector('.card-mouse-glow');
    if (glow) {
      glow.style.opacity = '0';
    }

    anime({
      targets: card,
      rotateX: 0,
      rotateY: 0,
      translateZ: 0,
      borderColor: 'rgba(255, 255, 255, 0.05)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      duration: 400,
      easing: 'easeOutQuad',
    });
  };

  const handleCardClick = (e) => {
    // Generate custom click ripple
    const rect = e.currentTarget.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.className = 'absolute bg-gold/15 rounded-full pointer-events-none transform scale-0';
    
    e.currentTarget.appendChild(ripple);

    anime({
      targets: ripple,
      scale: [0, 2],
      opacity: [1, 0],
      duration: 650,
      easing: 'easeOutExpo',
      complete: () => ripple.remove(),
    });
  };

  return (
    <section id="services" className="py-12 w-full bg-transparent overflow-hidden relative">
      <div className="container mx-auto px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            What We Do
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-offwhite tracking-wider uppercase mb-4">
            Our Services
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {servicesData.map((service, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              onClick={handleCardClick}
              className={`relative overflow-hidden glass-panel border border-white/5 py-12 px-8 flex flex-col justify-start rounded-xl select-none cursor-pointer transition-shadow duration-300 will-change-transform ${service.delayClass}`}
              style={{ perspective: 1000 }}
            >
              {/* Radial Mouse Hover Glow element inside card */}
              <div
                className="card-mouse-glow absolute -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none opacity-0 transition-opacity duration-300 -z-10"
                style={{
                  background: 'radial-gradient(circle, rgba(201, 168, 76, 0.08) 0%, rgba(201, 168, 76, 0) 70%)',
                }}
              />

              {/* Icon Frame */}
              <div className="w-16 h-16 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center text-gold text-2xl mb-8 group-hover:bg-gold group-hover:text-bg transition-colors duration-300">
                <i className={`fa-solid ${service.icon}`}></i>
              </div>

              {/* Card Title */}
              <h3 className="font-sub text-2xl font-bold uppercase tracking-wider text-offwhite mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-muted leading-relaxed mb-8 flex-grow">
                {service.desc}
              </p>

              {/* Feature Checklist */}
              <ul className="flex flex-col gap-3 pt-6 border-t border-white/5">
                {service.features.map((feat, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 font-sub text-sm uppercase text-offwhite tracking-wide">
                    <i className="fa-solid fa-circle-check text-gold text-xs"></i>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Deliverables Scope FAQ */}
        <div className="mt-16 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-display text-3xl text-gold uppercase tracking-wider mb-4">
              Project Delivery Pipeline
            </h3>
            <p className="font-body text-sm text-muted leading-relaxed mb-4">
              Our post-production lifecycle is optimized for clear collaboration. We deliver high-fidelity deliverables via Frame.io, allowing you to annotate frame-specific modifications directly on the review timeline.
            </p>
            <p className="font-body text-sm text-muted leading-relaxed">
              Every production package includes standardized format outputs (9:16 and 16:9), clean (no-text) renders for future localization, and color grade look-up profiles (LUTs) used on your project.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Standard Output Formats</h4>
              <p className="font-body text-sm text-muted leading-relaxed">Compressed H.264/H.265 codecs for web deployment, or raw ProRes 422 files for commercial broadcast uses.</p>
            </div>
            <div>
              <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Collaboration Cycle</h4>
              <p className="font-body text-sm text-muted leading-relaxed">Standard production includes 3 comprehensive cycles of visual revisions to refine transition pacing and audio cues.</p>
            </div>
            <div>
              <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Archiving Policy</h4>
              <p className="font-body text-sm text-muted leading-relaxed">We archive project assets for 6 months after delivery, making it simple to request localized visual variations later.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating waves floats keyframe animation injector */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
}
