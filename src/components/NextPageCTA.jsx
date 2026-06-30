import React, { useRef } from 'react';
import anime from 'animejs';

export default function NextPageCTA({ currentPage, setCurrentPage }) {
  const arrowRef = useRef(null);

  const routeSequence = {
    home: { nextName: 'work', label: 'View Selected Work' },
    work: { nextName: 'services', label: 'Explore Our Services' },
    services: { nextName: 'about', label: 'Our Creative Process' },
    about: { nextName: 'contact', label: 'Get in Touch' },
    contact: { nextName: 'home', label: 'Back to Home' }
  };

  const currentRoute = routeSequence[currentPage];
  if (!currentRoute) return null;

  const handleMouseEnter = () => {
    anime({
      targets: arrowRef.current,
      translateX: 12,
      duration: 350,
      easing: 'easeOutExpo'
    });
  };

  const handleMouseLeave = () => {
    anime({
      targets: arrowRef.current,
      translateX: 0,
      duration: 300,
      easing: 'easeOutExpo'
    });
  };

  const handleClick = () => {
    setCurrentPage(currentRoute.nextName);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="w-full py-16 bg-transparent flex justify-center items-center border-t border-white/5">
      <button
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col items-center justify-center text-center cursor-pointer select-none outline-none focus:outline-none min-h-[44px] px-8"
      >
        <span className="font-sub text-xs text-muted uppercase tracking-[0.25em] font-bold mb-3 block group-hover:text-gold transition-colors duration-300">
          Continue Journey
        </span>
        <div className="flex items-center gap-4">
          <span className="font-display text-3xl md:text-5xl text-offwhite uppercase tracking-wider group-hover:text-gold transition-colors duration-300">
            {currentRoute.label}
          </span>
          <span
            ref={arrowRef}
            className="text-2xl md:text-4xl text-gold flex items-center justify-center transition-transform duration-300"
          >
            <i className="fa-solid fa-arrow-right-long"></i>
          </span>
        </div>
      </button>
    </div>
  );
}
