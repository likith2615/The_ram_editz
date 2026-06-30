import React, { useState } from 'react';
import anime from 'animejs';

export default function Contact() {
  const [form, setForm] = useState({ name: '', type: '', budget: '₹500', message: '' });
  const [status, setStatus] = useState('idle'); // idle, launching, complete
  const [openFaq, setOpenFaq] = useState(null);
  const [budgetVal, setBudgetVal] = useState(500);

  const faqs = [
    { q: "What is your standard turnaround time?", a: "For social reels, our turnaround is 48-72 hours. Brand films and complex commercial videos typically take 7-14 business days depending on footage scope." },
    { q: "Do you supply sound effects and music licensing?", a: "Yes, we handle sound design (Foley SFX, audio mixes) and utilize licensed libraries for music so your videos remain strike-free on all networks." },
    { q: "What formats do you deliver?", a: "We deliver full-resolution master files (MP4 or ProRes) in 9:16 portrait, 16:9 landscape, and 1:1 square ratios based on your request." }
  ];

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBudgetChange = (e) => {
    const newVal = parseInt(e.target.value, 10);
    setForm({ ...form, budget: `₹${newVal.toLocaleString('en-IN')}${newVal >= 50000 ? '+' : ''}` });

    const display = document.getElementById('react-budget-display');
    if (display) {
      const counterObj = { val: budgetVal };
      anime({
        targets: counterObj,
        val: newVal,
        round: 1,
        duration: 200,
        easing: 'easeOutQuad',
        update: () => {
          display.textContent = `₹${counterObj.val.toLocaleString('en-IN')}${newVal >= 50000 ? '+' : ''}`;
        }
      });
    }
    setBudgetVal(newVal);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== 'idle') return;

    setStatus('launching');

    // Rocket launch animation on the submit button
    anime({
      targets: '#submit-btn-rocket',
      translateY: -350,
      scale: 0.15,
      opacity: 0,
      rotate: -15,
      duration: 900,
      easing: 'easeInBack',
      complete: () => {
        setStatus('complete');
        triggerWhatsAppRedirect();
      }
    });
  };

  const triggerWhatsAppRedirect = () => {
    const textTemplate = `Hello RAM Editz! I'd like to discuss a project.

*Project Inquiry Details:*
• *Name:* ${form.name}
• *Project Type:* ${form.type}
• *Budget Range:* ${form.budget}

*Project Brief / Message:*
${form.message}`;

    const encoded = encodeURIComponent(textTemplate);
    const number = '918555946223'; // Real WhatsApp number

    setTimeout(() => {
      window.open(`https://wa.me/${number}?text=${encoded}`, '_blank');
      // Reset form
      setForm({ name: '', type: '', budget: '₹500', message: '' });
      setBudgetVal(500);
      setStatus('idle');
      
      // Reset button position
      const btn = document.getElementById('submit-btn-rocket');
      if (btn) {
        btn.style.transform = '';
        btn.style.opacity = '1';
      }
    }, 2200);
  };

  return (
    <section id="contact" className="py-12 w-full bg-transparent overflow-hidden relative">

      <div className="container mx-auto px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="font-sub text-sm text-gold tracking-[0.2em] font-bold block mb-3 uppercase">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl text-offwhite tracking-wider uppercase mb-4">
            Start a Project
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto rounded-xl glass-panel-glow border border-gold/15 p-8 md:p-12 relative">
          
          {/* Confirmation Overlay Modal */}
          {status === 'complete' && (
            <div className="absolute inset-0 bg-bg/95 flex flex-col items-center justify-center text-center p-8 rounded-xl z-20 transition-opacity duration-300">
              <div className="w-20 h-20 rounded-full border border-gold flex items-center justify-center text-gold text-3xl mb-6 shadow-gold animate-bounce">
                <i className="fa-solid fa-paper-plane"></i>
              </div>
              <h3 className="font-display text-3xl text-gold uppercase tracking-wider mb-3">
                Rocket Launched!
              </h3>
              <p className="font-sub text-sm text-muted uppercase tracking-widest max-w-sm">
                Project brief assembled successfully. Redirecting you to WhatsApp...
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Input Row 1 */}
            <div className="flex flex-col gap-2">
              <label htmlFor="client-name" className="font-sub text-xs uppercase tracking-widest text-offwhite font-bold">
                Full Name *
              </label>
              <input
                id="client-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                required
                placeholder="e.g. John Doe"
                className="w-full bg-[#050505] border border-white/5 focus:border-gold px-5 py-3.5 outline-none text-offwhite text-sm transition-colors rounded-none placeholder:text-muted/65"
              />
            </div>

            {/* Input Row 2 Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="project-type" className="font-sub text-xs uppercase tracking-widest text-offwhite font-bold">
                  Project Type *
                </label>
                <select
                  id="project-type"
                  name="type"
                  value={form.type}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#050505] border border-white/5 focus:border-gold px-5 py-3.5 outline-none text-offwhite text-sm transition-colors rounded-none appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='%23C9A84C' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                  }}
                >
                  <option value="" disabled>Select project type...</option>
                  <option value="Reels & Shorts">Reels & Shorts</option>
                  <option value="Brand Film">Brand Film</option>
                  <option value="Music Video">Music Video</option>
                  <option value="Other Edit">Other Commercial</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="budget-range" className="font-sub text-xs uppercase tracking-widest text-offwhite font-bold flex justify-between">
                  <span>Project Budget *</span>
                  <span id="react-budget-display" className="text-gold font-mono font-bold">₹500</span>
                </label>
                <div className="relative pt-2">
                  <input
                    type="range"
                    id="budget-range"
                    name="budget"
                    min="500"
                    max="50000"
                    step="500"
                    value={budgetVal}
                    onChange={handleBudgetChange}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold focus:outline-none"
                    style={{ accentColor: '#C9A84C' }}
                  />
                  <div className="flex justify-between font-sub text-[10px] text-muted tracking-wider mt-2">
                    <span>₹500</span>
                    <span>₹50,000+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Row 3 */}
            <div className="flex flex-col gap-2">
              <label htmlFor="project-message" className="font-sub text-xs uppercase tracking-widest text-offwhite font-bold">
                Project Brief *
              </label>
              <textarea
                id="project-message"
                name="message"
                value={form.message}
                onChange={handleInputChange}
                required
                rows="5"
                placeholder="Describe your visual concept, reference edits, pacing targets..."
                className="w-full bg-[#050505] border border-white/5 focus:border-gold px-5 py-3.5 outline-none text-offwhite text-sm transition-colors rounded-none placeholder:text-muted/65"
              />
            </div>

            {/* Submit Button */}
            <div className="relative mt-4">
              <button
                id="submit-btn-rocket"
                type="submit"
                className="w-full bg-gold text-bg py-4 px-8 font-sub text-base uppercase tracking-widest font-bold shadow-gold flex items-center justify-center gap-3 active:scale-[0.98] transition-transform duration-100 rounded-none cursor-none overflow-hidden"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                Send Brief on WhatsApp &rarr;
              </button>
            </div>

            <p className="text-center font-body text-xs text-muted mt-2">
              <i className="fa-regular fa-clock"></i> We typically reply within 2 hours
            </p>
          </form>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-2xl mx-auto mt-16 pt-12 border-t border-white/5">
          <h3 className="font-display text-3xl text-gold uppercase tracking-wider mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-white/5 rounded-lg overflow-hidden bg-card/40 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left py-4 px-6 font-sub text-base font-bold uppercase tracking-wider text-offwhite flex justify-between items-center hover:bg-white/[0.02] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="text-gold text-lg transition-transform duration-300">
                      <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`} />
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-40 opacity-100 py-4 px-6 border-t border-white/5' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}
                  >
                    <p className="font-body text-sm text-muted leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
