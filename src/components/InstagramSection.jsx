import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function InstagramSection() {
  const sectionRef = useRef(null);

  const instagramItems = [
    {
      id: 2,
      embedUrl: 'https://www.instagram.com/reel/DUYYWrEk6m6/',
      permalink: 'https://www.instagram.com/reel/DUYYWrEk6m6/?utm_source=ig_embed&utm_campaign=loading',
      author: 'Ashv',
    },
    {
      id: 3,
      embedUrl: 'https://www.instagram.com/reel/DT5iXOhiQ_3/',
      permalink: 'https://www.instagram.com/reel/DT5iXOhiQ_3/?utm_source=ig_embed&utm_campaign=loading',
      author: 'Ramm🙋 (@the_ram_editzz)',
    },
    {
      id: 4,
      embedUrl: 'https://www.instagram.com/reel/DWbvkhEhEL3/',
      permalink: 'https://www.instagram.com/reel/DWbvkhEhEL3/?utm_source=ig_embed&utm_campaign=loading',
      author: 'Mańoj ..🚀 (@mits__abbai)',
    },
  ];

  // Dynamic script loader for Instagram embed SDK
  useEffect(() => {
    if (!document.querySelector('script[src*="instagram.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // IntersectionObserver entrance animations for Instagram cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '.instagram-card-wrap',
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(100),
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

  return (
    <section id="social" ref={sectionRef} className="py-12 w-full bg-transparent overflow-hidden">
      <div className="container mx-auto px-8">

        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Social Feeds
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-offwhite tracking-wider uppercase mb-4">
            Instagram Reels
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Instagram Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {instagramItems.map((item) => (
            <div
              key={item.id}
              className="instagram-card-wrap opacity-0 w-full rounded-xl glass-panel-glow border border-gold/15 hover:border-gold/30 hover:shadow-gold overflow-hidden p-3 transition-all duration-300"
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink={item.permalink}
                data-instgrm-version="14"
                style={{ background: 'transparent', border: 0, margin: 0, width: '100%' }}
              >
                <div className="p-4 text-center">
                  <a href={item.embedUrl} target="_blank" rel="noopener noreferrer"
                    className="text-gold font-sub text-xs tracking-wider uppercase hover:text-gold-amber transition-colors">
                    View on Instagram — {item.author}
                  </a>
                </div>
              </blockquote>
            </div>
          ))}
        </div>

        {/* Strategic Context Grid */}
        <div className="mt-16 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-display text-3xl text-gold uppercase tracking-wider mb-4">
              Pacing the Algorithm
            </h3>
            <p className="font-body text-sm text-muted leading-relaxed mb-4">
              Short-form vertical video is dictated entirely by milliseconds. Our editing process begins with retention auditing: selecting the absolute highest impact visual hooks, adding synced typography overlays, and compressing silent gaps to maximize algorithmic distribution.
            </p>
            <p className="font-body text-sm text-muted leading-relaxed">
              We work directly with creators, startup founders, and lifestyle brands to establish dynamic editing identities that convert casual scrollers into highly engaged channel subscribers.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-xl border border-white/5 flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <span className="text-gold text-xl pt-1"><i className="fa-solid fa-bolt" /></span>
              <div>
                <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Visual Hook Design</h4>
                <p className="font-body text-xs text-muted">First 3 seconds are color-graded and sound-styled specifically to stop the swipe.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-gold text-xl pt-1"><i className="fa-solid fa-closed-captioning" /></span>
              <div>
                <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Kinetic Auto-Captions</h4>
                <p className="font-body text-xs text-muted">Synchronized, high-contrast text layers that keep viewers locked in even without audio.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-gold text-xl pt-1"><i className="fa-solid fa-arrow-trend-up" /></span>
              <div>
                <h4 className="font-sub text-base font-bold text-offwhite uppercase tracking-wider mb-1">Audience Optimization</h4>
                <p className="font-body text-xs text-muted">Engineered ratios and export formats built specifically for Instagram Reels, YouTube Shorts, and TikTok.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
