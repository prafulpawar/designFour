import { motion } from 'framer-motion';

export default function WaveSeparator() {
  return (
    <div className="w-full overflow-hidden mt-12 mb-20">
      <motion.svg 
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none" 
        className="w-full h-24 text-white/40 fill-current" 
        animate={{ x: [0, -100, 0] }} 
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.26,192.39,101.44Z"></path>
      </motion.svg>
    </div>
  );
}