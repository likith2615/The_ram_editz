import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function Stats() {
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  const [statsData, setStatsData] = useState(() => {
    const saved = localStorage.getItem('ram_home_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      { target: 150, suffix: '+', label: 'Projects Completed', percent: 85 },
      { target: 50, suffix: '+', label: 'Happy Clients', percent: 75 },
      { target: 2, suffix: '+', label: 'Years Experience', percent: 60 },
      { target: 100, suffix: '%', label: 'On Time Delivery', percent: 100 },
    ];
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            animateNumbers();
            animateCircles();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateNumbers = () => {
    statsData.forEach((stat, idx) => {
      const el = document.getElementById(`stat-number-${idx}`);
      if (!el) return;

      const obj = { val: 0 };
      anime({
        targets: obj,
        val: stat.target,
        round: 1,
        duration: 2000,
        easing: 'easeInOutExpo',
        update: () => {
          el.textContent = `${obj.val}${stat.suffix}`;
        },
      });
    });
  };

  const animateCircles = () => {
    anime({
      targets: '.stat-progress-circle',
      strokeDashoffset: [anime.setDashoffset, (el) => {
        const percent = el.getAttribute('data-percent');
        const radius = el.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        return circumference - (circumference * percent) / 100;
      }],
      duration: 1800,
      easing: 'easeOutQuart',
      delay: anime.stagger(100),
    });
  };

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-10 w-full bg-transparent overflow-hidden"
    >
      <div className="container mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
        {statsData.map((stat, idx) => {
          const radius = 45;
          const circumference = 2 * Math.PI * radius;

          return (
            <div
              key={idx}
              className="flex flex-col items-center justify-center text-center relative py-4 group"
            >
              {/* Futuristic Drawing SVG Radial progress behind the number */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 lg:w-36 lg:h-36 flex items-center justify-center -z-10 opacity-30 group-hover:opacity-50 transition-all duration-300">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Track Circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stroke-muted/10 fill-none"
                    strokeWidth="2"
                  />
                  {/* Glowing Animated Segment */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stat-progress-circle stroke-gold fill-none"
                    strokeWidth="3.5"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference}
                    data-percent={stat.percent}
                    style={{
                      strokeLinecap: 'round',
                      filter: 'drop-shadow(0 0 4px rgba(201, 168, 76, 0.4))',
                    }}
                  />
                </svg>
              </div>

              {/* Number Count */}
              <div
                id={`stat-number-${idx}`}
                className="font-display text-5xl md:text-6xl lg:text-7xl text-gold tracking-tight leading-none mb-3 selection:bg-gold selection:text-bg"
              >
                0{stat.suffix}
              </div>

              {/* Label */}
              <div className="font-sub text-xs lg:text-sm tracking-[0.2em] text-offwhite uppercase font-bold">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
