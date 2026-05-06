import { motion } from "framer-motion";
import { springConfig } from "../../lib/animations";

const LINKS = [
  { label: "The Journey", href: "/membership" },
  { label: "Our Philosophy", href: "/philosophy" },
  { label: "Trust & Safety", href: "/safety" },
  { label: "FAQ", href: "/faq" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const MARQUEE_TEXT = "REAL PEOPLE. REAL CONNECTION. MORE THAN SMALL TALK. ";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#2D2A26] text-[#FDFBF7] pt-16 pb-8 px-6 rounded-t-[3rem] relative overflow-hidden mt-12 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
      
      {/* 1. Infinite Editorial Marquee */}
      <div className="w-full overflow-hidden border-b border-[#FDFBF7]/10 pb-8 mb-16 relative">
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#2D2A26] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#2D2A26] to-transparent z-10" />
        
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          className="flex whitespace-nowrap text-[#FDFBF7]/40 font-serif text-3xl md:text-5xl tracking-wide uppercase"
        >
          {MARQUEE_TEXT} {MARQUEE_TEXT} {MARQUEE_TEXT} {MARQUEE_TEXT}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20 relative z-10">
        
        {/* 2. Brand Column */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">The Local Club.</h2>
            <p className="text-[#FDFBF7]/60 text-lg font-light max-w-sm leading-relaxed mb-8">
              Skip the small talk. Curated offline experiences designed for genuine adult friendships.
            </p>
          </div>
          
          <div className="inline-flex items-center gap-3 text-[#E56B55] font-medium text-sm tracking-widest uppercase">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E56B55] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E56B55]"></span>
            </span>
            Currently curating in Ottawa
          </div>
        </div>

        {/* 3. Navigation Links (Interactive Glide) */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h3 className="text-[#FDFBF7]/40 font-medium tracking-widest uppercase text-sm mb-4">Explore</h3>
          {LINKS.map((link, idx) => (
            <motion.a 
              key={idx} 
              href={link.href}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="w-fit flex items-center gap-2 text-xl font-serif text-[#FDFBF7]/80 hover:text-[#E56B55] transition-colors"
            >
              <motion.span
                variants={{
                  rest: { x: -10, opacity: 0 },
                  hover: { x: 0, opacity: 1 }
                }}
                transition={springConfig}
                className="text-[#E56B55]"
              >
                —
              </motion.span>
              <motion.span
                variants={{
                  rest: { x: -10 },
                  hover: { x: 5 }
                }}
                transition={springConfig}
              >
                {link.label}
              </motion.span>
            </motion.a>
          ))}
        </div>

        {/* 4. Social & Action Column */}
        <div className="md:col-span-3 flex flex-col gap-8">
          <div>
            <h3 className="text-[#FDFBF7]/40 font-medium tracking-widest uppercase text-sm mb-6">Follow the vibe</h3>
            <div className="flex gap-4">
              {/* Instagram Icon */}
              <motion.a 
                href="#"
                whileHover={{ scale: 1.1, rotate: 5, backgroundColor: "#E56B55", color: "#FDFBF7" }}
                whileTap={{ scale: 0.9 }}
                transition={springConfig}
                className="w-14 h-14 rounded-full border border-[#FDFBF7]/20 flex items-center justify-center text-[#FDFBF7]/80 hover:border-transparent transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </motion.a>
              
              {/* TikTok Icon */}
              <motion.a 
                href="#"
                whileHover={{ scale: 1.1, rotate: -5, backgroundColor: "#E56B55", color: "#FDFBF7" }}
                whileTap={{ scale: 0.9 }}
                transition={springConfig}
                className="w-14 h-14 rounded-full border border-[#FDFBF7]/20 flex items-center justify-center text-[#FDFBF7]/80 hover:border-transparent transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
              </motion.a>
            </div>
          </div>

          {/* Interactive Back to Top Button */}
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={springConfig}
            className="w-fit mt-auto bg-[#FDFBF7]/10 hover:bg-[#FDFBF7]/20 text-[#FDFBF7] px-6 py-3 rounded-full flex items-center gap-3 transition-colors text-sm font-medium"
          >
            Back to Top
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
          </motion.button>
        </div>

      </div>

      {/* 5. Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-[#FDFBF7]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#FDFBF7]/40 font-light">
        <p>© {new Date().getFullYear()} The Local Club. All rights reserved.</p>
        <div className="flex gap-6">
          {LEGAL_LINKS.map((link, idx) => (
            <a key={idx} href={link.href} className="hover:text-[#FDFBF7] transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      </div>

    </footer>
  );
}