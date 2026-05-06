import { motion } from 'framer-motion';

export default function Legal({ title }) {
  // Dummy text repeated for scroll demonstration
  const sections = [
    { h: "1. Information Collection", p: "We collect information like water in a reservoir—only what we need, and we keep it clean and secure. Your personal data is never sold to third parties." },
    { h: "2. Offline Safety", p: "Your safety in our circles is paramount. We vet venues and enforce community guidelines to ensure every ripple created is a positive one." },
    { h: "3. Data Retention", p: "If you decide to leave the current, your data leaves with you. We securely erase inactive accounts after 12 months." },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex relative min-h-screen">
      {/* The Vertical Wave */}
      <div className="w-16 hidden md:block border-r border-white/40 mr-12 relative">
        <motion.div 
          className="absolute top-0 right-[-1px] w-[2px] bg-gradient-to-b from-oceanic via-deepOcean to-coral"
          initial={{ height: "0%" }}
          whileInView={{ height: "100%" }}
          transition={{ duration: 2, ease: "easeOut" }}
          viewport={{ once: true }}
        />
      </div>

      <div className="flex-1 pb-32">
        <h1 className="text-5xl font-bold text-deepOcean mb-12">{title}</h1>
        
        <div className="space-y-16">
          {sections.map((sec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">{sec.h}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{sec.p}</p>
            </motion.div>
          ))}
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass p-8 rounded-3xl mt-12 border-coral/30"
          >
            <h3 className="text-xl font-bold text-coral mb-2">The Golden Rule</h3>
            <p className="text-slate-600">Treat others with the kindness and warmth you seek. Simple as that.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}