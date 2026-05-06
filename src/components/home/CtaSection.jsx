import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { springConfig, staggerContainer, fadeInUp, interactiveItem } from './../../lib/animations';

export default function CtaSection() {
  return (
    <div className="w-full pb-32 px-6 flex justify-center">
      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative max-w-5xl w-full bg-forest p-12 md:p-20 rounded-[3rem] text-center shadow-tactile overflow-hidden border border-forest"
      >
        {/* Editorial Architectural Accents (Replacing the SaaS blobs) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
          <div className="w-[120%] h-[200%] border-[1px] border-paper rounded-[100%] absolute -rotate-12" />
          <div className="w-[100%] h-[150%] border-[1px] border-paper rounded-[100%] absolute rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          
          {/* Tactile Icon Badge */}
          <motion.div variants={fadeInUp} className="w-20 h-20 bg-paper/10 backdrop-blur-md text-paper rounded-full flex items-center justify-center text-4xl mb-8 shadow-inner ring-1 ring-white/20">
            🌿
          </motion.div>
          
          {/* Pre-heading Label */}
          <motion.div variants={fadeInUp} className="text-terracotta font-medium tracking-widest uppercase mb-6 text-sm">
            Phase 1 Pilot
          </motion.div>

          {/* Editorial Headline */}
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-serif text-paper mb-6 leading-tight">
            Ready to break <br className="hidden md:block" /> out of the bubble?
          </motion.h2>
          
          {/* Warm Subtext */}
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-paper/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            We are currently preparing for our Phase 1 Pilot Launch in Ottawa. Join the waitlist to secure your spot for the first curated Meet & Greets.
          </motion.p>
          
          {/* Interactive Button */}
          <motion.div variants={fadeInUp}>
            <Link to="/waitlist">
              <motion.button 
                variants={interactiveItem}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="bg-terracotta text-paper px-10 py-5 rounded-full text-lg md:text-xl font-medium shadow-[0_10px_30px_-10px_rgba(229,107,85,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(229,107,85,0.6)] transition-shadow flex items-center gap-3 mx-auto"
              >
                Join the Ottawa Waitlist
                <motion.span 
                  className="text-2xl leading-none"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={springConfig}
                >
                  →
                </motion.span>
              </motion.button>
            </Link>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}