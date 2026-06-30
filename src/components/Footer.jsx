import React from 'react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 py-12 relative overflow-hidden">
      {/* Decorative stars/background details */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
        <div className="absolute w-1 h-1 bg-gold rounded-full" style={{ top: '30%', left: '10%' }} />
        <div className="absolute w-1 h-1 bg-gold rounded-full" style={{ top: '70%', left: '80%' }} />
      </div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Side Logo */}
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage('home');
            }}
            className="font-display text-3xl tracking-wider text-offwhite hover:text-gold transition-colors duration-300"
          >
            RAM <span className="text-gold">EDITZ</span>
          </a>
          <span className="font-body text-xs text-muted mt-2">
            &copy; 2025 RAM Editz. All rights reserved.
          </span>
        </div>

        {/* Middle Nav Links */}
        <nav className="flex gap-8 flex-wrap justify-center font-sub text-sm uppercase tracking-widest text-muted">
          {['work', 'services', 'about', 'contact'].map((target) => (
            <a
              key={target}
              href={target === 'work' ? '#work' : `#${target}`}
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage(target);
              }}
              className="hover:text-gold transition-colors"
            >
              {target}
            </a>
          ))}
        </nav>

        {/* Right Side Socials */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <a
            href="https://instagram.com/the_ram_editzz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card border border-gold/15 hover:border-gold px-4 py-2 rounded-full text-offwhite hover:text-gold hover:bg-gold/5 transition-all duration-300 shadow-gold"
            aria-label="Instagram Link"
          >
            <i className="fa-brands fa-instagram text-lg"></i>
            <span className="font-sub text-xs tracking-wider">@the_ram_editzz</span>
            <div className="flex items-center gap-1.5 border-l border-white/10 pl-3">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
              <span className="font-mono text-xs font-bold text-gold">10.9K+ FOLLOWERS</span>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
