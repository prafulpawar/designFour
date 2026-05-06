import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const circleOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <div ref={containerRef} className="max-w-4xl mx-auto px-6 py-20 relative">
      {/* Background Streams SVG */}
      <div className="absolute inset-0 pointer-events-none flex justify-center z-[-1] opacity-40">
        <svg viewBox="0 0 400 1000" className="w-full h-[1500px] stroke-deepOcean fill-none stroke-[4] stroke-linecap-round">
          {/* Stream 1 */}
          <motion.path 
            d="M 50,0 C 50,300 200,400 200,700" 
            style={{ pathLength }} 
            className="stroke-peach"
          />
          {/* Stream 2 */}
          <motion.path 
            d="M 350,0 C 350,300 200,400 200,700" 
            style={{ pathLength }}
            className="stroke-lavender"
          />
          {/* The Glowing Circle at the end */}
          <motion.circle 
            cx="200" cy="750" r="50" 
            style={{ opacity: circleOpacity }}
            className="stroke-coral fill-coral/20 stroke-[8]"
          />
        </svg>
      </div>

      <div className="space-y-64 pb-64">
        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass p-10 rounded-[3rem] max-w-lg"
        >
          <h2 className="text-3xl font-bold text-deepOcean mb-4">The Isolation Epidemic</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            In cities packed with millions, it's never been easier to feel entirely alone. We created our lives in separate, parallel streams, never quite intersecting.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass p-10 rounded-[3rem] max-w-lg ml-auto"
        >
          <h2 className="text-3xl font-bold text-deepOcean mb-4">Changing the Current</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            What if we forced the streams to cross? Not through digital likes or endless swiping, but through intentional, small-group offline moments.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass p-10 rounded-[3rem] max-w-lg mx-auto text-center relative mt-32"
        >
          <h2 className="text-4xl font-bold text-coral mb-4">The Friendship Circle</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            When lives weave together, the circle is complete. A strong, vibrant community formed by organic, real-world connection.
          </p>
        </motion.div>
      </div>
    </div>
  );
}