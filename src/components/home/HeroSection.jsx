import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 w-full relative">
      <motion.div 
        style={{ x: springX, y: springY }}
        className="relative flex items-center justify-center w-full max-w-4xl aspect-square bg-gradient-to-tr from-peach/40 via-lavender/40 to-oceanic/40 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] backdrop-blur-sm border border-white/30 shadow-2xl"
        animate={{
          borderRadius: [
            "40% 60% 70% 30% / 40% 50% 60% 50%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "40% 60% 70% 30% / 40% 50% 60% 50%"
          ]
        }}
        transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
      >
        <div className="text-center z-10 p-10 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-tight">
              Find your <br/>
              <span className="text-deepOcean bg-clip-text">people.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 mx-auto leading-relaxed">
              Break out of your bubble. Meaningful, offline small-group circles for adults who want real connection, not just small talk.
            </p>
            <Link to="/waitlist">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass px-8 py-4 rounded-full text-lg font-semibold text-deepOcean flex items-center gap-3 mx-auto group hover:bg-white/60 transition-all shadow-lg"
              >
                Join the Waitlist
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}