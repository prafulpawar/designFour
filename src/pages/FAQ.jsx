import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Smooth spring animation for the slide-down effect
const springConfig = { type: "spring", stiffness: 100, damping: 20 };

const faqs = [
  { id: 1, q: "Is this a dating app?", a: "Absolutely not. We strictly focus on platonic, small-group friendships. No swiping, just genuine connections." },
  { id: 2, q: "How big are the circles?", a: "We keep it cozy. Circles are limited to 4-6 people to ensure everyone has a chance to speak and connect organically." },
  { id: 3, q: "Are events paid?", a: "The matching is part of your membership. You pay for your own coffee, drinks, or activities at the venue." },
  { id: 4, q: "What if I don't vibe with my group?", a: "That happens! We offer a simple $25 re-match option so you can attend another Meet & Greet without pressure." }
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="w-full bg-[#FDFBF7] px-6 py-32 min-h-[70vh] flex flex-col items-center">
      
      {/* Editorial Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-[#E56B55] font-medium tracking-widest uppercase mb-4 block text-sm">
          Got Questions?
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#2D2A26]">
          Curious Minds
        </h2>
      </motion.div>
      
      {/* Simple Accordion List */}
      <div className="flex flex-col gap-4 w-full max-w-2xl">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <motion.div
              key={faq.id}
              className={`w-full bg-white rounded-[2rem] overflow-hidden border transition-colors duration-300 ${
                isOpen ? "border-[#E56B55] shadow-md" : "border-[#EFEBE0] shadow-sm hover:border-[#2D2A26]/30"
              }`}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <h3 className="text-lg md:text-xl font-serif text-[#2D2A26]">
                  {faq.q}
                </h3>
                
                {/* Animated Plus/Minus Icon */}
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={springConfig}
                  className="text-2xl text-[#2D2A26]/50 flex-shrink-0 ml-4"
                >
                  +
                </motion.div>
              </button>

              {/* Slide Down Answer */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={springConfig}
                  >
                    <p className="px-8 pb-8 text-[#2D2A26]/70 leading-relaxed font-light text-lg">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}