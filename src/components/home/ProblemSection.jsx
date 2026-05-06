import { motion } from 'framer-motion';

export default function ProblemSection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }} 
      className="text-center max-w-3xl mx-auto mb-24"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-deepOcean mb-8">Making friends as an adult is hard.</h2>
      <p className="text-xl text-slate-600 leading-relaxed mb-12">
        Whether you're new to the city, working remotely, or just tired of shallow online interactions and random, awkward networking events. We believe there is a better way to meet beyond your bubble.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {["No Swiping", "No Awkward Mixers", "Platonic Only", "Safe & Guided"].map((tag, i) => (
          <span key={i} className="px-5 py-2 glass rounded-full text-slate-700 font-medium hover:bg-white/50 transition-colors cursor-default">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}