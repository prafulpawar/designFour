import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';

export default function Contact() {
  const [type, setType] = useState('help');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-12">
      <div className="flex gap-4 mb-8 bg-white/20 p-2 rounded-full glass">
        <button 
          onClick={() => setType('help')}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${type === 'help' ? 'bg-white shadow-sm text-deepOcean' : 'text-slate-600'}`}
        >
          I need help
        </button>
        <button 
          onClick={() => setType('partner')}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${type === 'partner' ? 'bg-white shadow-sm text-deepOcean' : 'text-slate-600'}`}
        >
          Partner with us
        </button>
      </div>

      <motion.div 
        layout
        className="glass rounded-[3rem] w-full max-w-xl relative p-1"
      >
        {/* Animated Wavy Border Overlay */}
        <div className="absolute inset-0 border-2 border-white/50 rounded-[3rem] pointer-events-none" style={{ clipPath: 'url(#wave-clip)' }} />
        
        <div className="bg-white/40 p-8 sm:p-12 rounded-[2.8rem]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key={type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="flex flex-col gap-5"
              >
                <input type="text" placeholder="Your Name" required className="w-full bg-white/60 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-deepOcean" />
                <input type="email" placeholder="Your Email" required className="w-full bg-white/60 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-deepOcean" />
                
                {type === 'partner' && (
                  <motion.input 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    type="text" 
                    placeholder="Company / Venue Name" 
                    className="w-full bg-white/60 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-deepOcean" 
                  />
                )}
                
                <textarea 
                  placeholder={type === 'help' ? "How can we help you flow better?" : "Tell us about your space/brand..."} 
                  rows={4} 
                  required 
                  className="w-full bg-white/60 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-deepOcean resize-none" 
                />
                
                <button type="submit" className="bg-deepOcean text-white rounded-full py-4 font-semibold mt-2 flex items-center justify-center gap-2 hover:bg-opacity-90">
                  Send Message <Send className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-20 text-center flex flex-col items-center"
              >
                <motion.div 
                  animate={{ x: [0, 100, 200], y: [0, -50, -200], opacity: [1, 1, 0], scale: [1, 1.2, 0.5] }}
                  transition={{ duration: 2, ease: "easeOut" }}
                >
                  <Send className="w-12 h-12 text-coral mb-6" />
                </motion.div>
                <h3 className="text-2xl font-bold text-deepOcean">Message floating away...</h3>
                <p className="text-slate-600 mt-2">We'll catch it and reply soon!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}