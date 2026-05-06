import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function PricingSection() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-32 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 40 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        viewport={{ once: true }} 
        className="text-center mb-16 max-w-2xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-deepOcean mb-4">A simple, transparent journey.</h2>
        <p className="text-xl text-slate-600">Try it out with zero pressure. If it clicks, dive deeper.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* Tier 1 */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="glass p-10 rounded-[3rem] flex flex-col relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-peach/30 rounded-full blur-2xl translate-x-10 -translate-y-10" />
          <span className="text-coral font-bold tracking-wider uppercase text-sm mb-2">Step 1</span>
          <h3 className="text-3xl font-bold text-slate-800 mb-2">Meet & Greet</h3>
          <div className="text-2xl font-semibold text-deepOcean mb-6">$39 <span className="text-lg text-slate-500 font-normal">one-time</span></div>
          <p className="text-slate-600 mb-8 flex-1">A curated, low-pressure first gathering (e.g. coffee or drinks). See if you naturally connect with your matched group.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-coral" /> Hand-picked group of 5-8</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-coral" /> Hosted in a public, safe venue</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-coral" /> Icebreaker prompts provided</li>
          </ul>
        </motion.div>

        {/* Tier 2 (Highlighted) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-xl border-2 border-white p-10 rounded-[3rem] flex flex-col relative overflow-hidden shadow-xl transform md:-translate-y-4"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-deepOcean/20 rounded-full blur-2xl translate-x-10 -translate-y-10" />
          <span className="text-deepOcean font-bold tracking-wider uppercase text-sm mb-2">Step 2</span>
          <h3 className="text-3xl font-bold text-slate-800 mb-2">Friendship Circle</h3>
          <div className="text-2xl font-semibold text-deepOcean mb-6">$129 <span className="text-lg text-slate-500 font-normal">one-time</span></div>
          <p className="text-slate-600 mb-8 flex-1">If the vibe is right, commit to a 4-week journey with your circle. Build real trust through consistent, guided shared experiences.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-deepOcean" /> 4 consecutive weekly meetups</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-deepOcean" /> Access to private group chat</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-deepOcean" /> Guided activities & deep talks</li>
          </ul>
        </motion.div>

        {/* Tier 3 */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="glass p-10 rounded-[3rem] flex flex-col relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-lavender/40 rounded-full blur-2xl translate-x-10 -translate-y-10" />
          <span className="text-purple-600 font-bold tracking-wider uppercase text-sm mb-2">Ongoing</span>
          <h3 className="text-3xl font-bold text-slate-800 mb-2">Alumni Club</h3>
          <div className="text-2xl font-semibold text-deepOcean mb-6">$19.99 <span className="text-lg text-slate-500 font-normal">/ month</span></div>
          <p className="text-slate-600 mb-8 flex-1">After your circle completes, keep the ripples expanding. Join our larger city-wide community.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-purple-500" /> Larger monthly community events</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-purple-500" /> Free re-matches to new groups</li>
            <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-purple-500" /> Partner venue discounts</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
}