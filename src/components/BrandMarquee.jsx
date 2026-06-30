import React from 'react';

export default function BrandMarquee() {
  const brands = [
    "STUDIO X", "LABEL CO", "BRAND ONE", "VECTR MEDIA", 
    "AURA CREATIVE", "NARRATIVE LABS", "VERTEX FILMS", "CHROMA EDITING"
  ];

  return (
    <div className="w-full bg-transparent py-10 border-y border-gold/10 overflow-hidden relative z-10 my-8">
      <div className="animate-marquee-slow">
        {/* Row 1 */}
        <div className="flex items-center gap-24 pr-24">
          {brands.map((brand, i) => (
            <span key={i} className="font-display text-2xl md:text-3xl text-muted/30 tracking-[0.25em] uppercase hover:text-gold/60 transition-colors duration-300">
              {brand}
            </span>
          ))}
        </div>
        {/* Row 2 */}
        <div className="flex items-center gap-24 pr-24">
          {brands.map((brand, i) => (
            <span key={`dup-${i}`} className="font-display text-2xl md:text-3xl text-muted/30 tracking-[0.25em] uppercase hover:text-gold/60 transition-colors duration-300">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
