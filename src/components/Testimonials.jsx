import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      rating: 5,
      quote: "Ram editz transformed our brand story into a cinematic experience. The engagement on our campaign tripled within the first week.",
      name: "Priya Reddy",
      role: "CMO, TechVista India",
      initials: "PR",
    },
    {
      rating: 5,
      quote: "Every frame feels intentional. They understood our vision before we could fully articulate it — true creative partners.",
      name: "Karthik Menon",
      role: "Founder, Pulse Studios",
      initials: "KM",
    },
    {
      rating: 5,
      quote: "From concept to delivery, the process was seamless. The final reel exceeded every expectation we had.",
      name: "Ananya Sharma",
      role: "Brand Director, Aarva Lifestyle",
      initials: "AS",
    },
  ];

  // Entrance animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '.testimonial-text-card',
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 700,
              easing: 'easeOutExpo',
              delay: anime.stagger(120),
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="py-12 w-full bg-transparent overflow-hidden">
      <div className="container mx-auto px-8">

        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Client Reviews
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-offwhite tracking-wider uppercase mb-4">
            What They Say
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Text-Only Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="testimonial-text-card opacity-0 glass-panel-glow border border-gold/10 rounded-2xl p-8 flex flex-col gap-5 hover:border-gold/30 hover:shadow-gold transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 text-gold text-base">
                {[...Array(item.rating)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-body text-[15px] text-offwhite/85 leading-relaxed italic flex-grow">
                "{item.quote}"
              </p>

              {/* Author Row */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-sub font-bold text-sm flex-shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="font-sub text-base font-bold uppercase tracking-wider text-gold leading-tight">
                    {item.name}
                  </h4>
                  <span className="font-body text-xs text-muted">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
