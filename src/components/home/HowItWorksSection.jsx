import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Users, Coffee } from 'lucide-react';

const steps = [
  {
    num: "1",
    icon: Compass,
    color: "bg-peach",
    textColor: "text-orange-500",
    title: "Join & Share Your Vibe",
    desc: "Complete a quick friendship style quiz. Tell us your interests, preferred neighborhoods, and whether you crave deep conversations or casual activities.",
    align: "md:justify-end",
    reverse: false
  },
  {
    num: "2",
    icon: Users,
    color: "bg-coral",
    textColor: "text-coral",
    title: "Your Curated Circle",
    desc: "You’re matched into a small, intentional group of 5-8 people. We design circles for diversity in background, but overlap in values, schedules, and energy levels.",
    align: "md:justify-start",
    reverse: true
  },
  {
    num: "3",
    icon: Coffee,
    color: "bg-deepOcean",
    textColor: "text-deepOcean",
    title: "The 4-Week Journey",
    desc: "Meet once a week. Start with a low-pressure coffee meet & greet. Progress to guided activities, deep conversation nights, and a celebration. Repeated interaction builds real trust.",
    align: "md:justify-end",
    reverse: false
  }
];

export default function HowItWorksSection() {
  const containerRef = useRef(null);
  
  // Track scroll progress relative to this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Transform scroll progress into percentage for the flowing river line
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative w-full mt-24 mb-40 py-10">
      
      {/* ================= THE RIVER TIMELINE ================= */}
      {/* Background empty track */}
      <div className="absolute top-0 bottom-0 left-[30px] md:left-[50%] w-2 md:-ml-[4px] bg-white/20 rounded-full shadow-inner" />
      
      {/* Scroll-filling fluid line */}
      <motion.div 
        className="absolute top-0 left-[30px] md:left-[50%] w-2 md:-ml-[4px] bg-gradient-to-b from-peach via-coral to-deepOcean rounded-full origin-top"
        style={{ height: lineHeight }}
      />

      {/* Traveling Glowing Droplet */}
      <motion.div 
        className="absolute left-[30px] md:left-[50%] w-6 h-6 -ml-[12px] rounded-full bg-white shadow-[0_0_20px_rgba(255,127,80,0.8)] border-4 border-coral z-20"
        style={{ top: lineHeight, translateY: "-50%" }}
      />

      {/* ================= CONTENT CARDS ================= */}
      <div className="flex flex-col gap-32 relative z-10 px-4 md:px-0 mt-10">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ type: "spring", bounce: 0.4, duration: 0.8, delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }} 
            className={`flex flex-col ${step.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-24 pl-16 md:pl-0`}
          >
            
            {/* Card Container */}
            <div className={`md:w-1/2 flex ${step.align}`}>
              <motion.div 
                whileHover="hover"
                className="glass p-10 rounded-[3rem] max-w-md w-full relative overflow-hidden group cursor-default"
              >
                {/* Liquid Hover Background Reveal */}
                <motion.div 
                  className={`absolute -bottom-20 -right-20 w-64 h-64 ${step.color} rounded-full mix-blend-multiply blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700`}
                  variants={{
                    hover: { scale: 1.5, x: -20, y: -20, transition: { duration: 0.8 } }
                  }}
                />

                {/* The Number Node with Infinite Ripple */}
                <div className={`absolute ${step.reverse ? 'md:-left-8' : 'md:-right-8'} -left-8 md:top-1/2 md:-translate-y-1/2 -top-6 w-16 h-16`}>
                  {/* Ripple Rings */}
                  <motion.div 
                    animate={{ scale: [1, 2], opacity: [0.5, 0] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className={`absolute inset-0 rounded-full ${step.color} opacity-50`}
                  />
                  <motion.div 
                    animate={{ scale: [1, 2.5], opacity: [0.3, 0] }} 
                    transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
                    className={`absolute inset-0 rounded-full ${step.color} opacity-30`}
                  />
                  {/* Solid Circle */}
                  <div className={`relative w-full h-full ${step.color} text-white flex items-center justify-center rounded-full text-2xl font-bold shadow-xl border-4 border-white`}>
                    {step.num}
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  {/* Floating Icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                  >
                    <step.icon className={`w-12 h-12 ${step.textColor} mb-6`} />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-deepOcean transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {step.desc}
                  </p>
                </div>
                
              </motion.div>
            </div>

            {/* Empty space for alternating layout on desktop */}
            <div className="md:w-1/2 hidden md:block" />

          </motion.div>
        ))}
      </div>
    </div>
  );
}