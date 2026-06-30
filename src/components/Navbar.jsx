import React, { useEffect, useState } from 'react';
import anime from 'animejs';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    if (!mobileOpen) {
      setMobileOpen(true);
      document.body.style.overflow = 'hidden';
      anime({
        targets: '#mobile-menu-drawer',
        translateX: ['100%', '0%'],
        duration: 500,
        easing: 'easeOutExpo',
      });
    } else {
      document.body.style.overflow = '';
      anime({
        targets: '#mobile-menu-drawer',
        translateX: ['0%', '100%'],
        duration: 400,
        easing: 'easeInExpo',
        complete: () => setMobileOpen(false),
      });
    }
  };

  const handleLinkClick = (targetPage) => {
    if (mobileOpen) {
      document.body.style.overflow = '';
      setMobileOpen(false);
    }
    setCurrentPage(targetPage);
  };

  const navItems = [
    { label: 'Work', target: 'work' },
    { label: 'Services', target: 'services' },
    { label: 'About', target: 'about' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-xl border-b border-gold/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center h-16">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-2xl tracking-[0.1em] text-offwhite hover:text-gold transition-colors duration-300"
          >
            RAM <span className="text-gold">EDITZ</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-10">
            {navItems.map((item) => (
              <a
                key={item.target}
                href={item.target === 'work' ? '#work' : `#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
                className="font-sub text-base uppercase tracking-[0.1em] transition-colors duration-300 relative py-1 text-offwhite hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Right */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="btn btn-outline border-2 border-gold text-gold font-sub text-sm uppercase tracking-wider py-2.5 px-6 rounded-none hover:bg-gold hover:text-bg transition-all duration-300"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col justify-between w-8 h-6 focus:outline-none min-h-[44px] min-w-[44px] items-center justify-center"
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-[2px] bg-offwhite transition-transform duration-300 ${
                mobileOpen ? 'transform rotate-45 translate-y-[9px] bg-gold' : ''
              }`}
            />
            <span
              className={`w-full h-[2px] bg-offwhite transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-full h-[2px] bg-offwhite transition-transform duration-300 ${
                mobileOpen ? 'transform -rotate-45 translate-y-[-9px] bg-gold' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile slide-in overlay menu */}
      <div
        id="mobile-menu-drawer"
        className={`fixed top-0 right-0 w-full h-screen bg-bg/98 border-l-2 border-gold/40 z-50 md:hidden flex flex-col items-center justify-center translate-x-full ${
          mobileOpen ? 'block' : 'hidden'
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.target}
              href={item.target === 'work' ? '#work' : `#${item.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.target);
              }}
              className="font-display text-4xl uppercase tracking-widest min-h-[44px] flex items-center text-offwhite hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="btn btn-filled bg-gold text-bg font-sub text-lg uppercase tracking-wider py-3 px-8 mt-4 rounded-none hover:bg-gold/80 transition-colors"
          >
            Start a Project
          </a>
        </nav>
      </div>
    </>
  );
}
