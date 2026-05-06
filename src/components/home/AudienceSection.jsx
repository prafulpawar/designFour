import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Sparkles } from 'lucide-react';

const audiences = [
  { icon: MapPin, title: "New Arrivals", desc: "Recently moved to the city and looking to build a fresh, reliable support system." },
  { icon: ShieldCheck, title: "Life Transitions", desc: "Remote workers, empty nesters, career changers, or those rebuilding their social circles." },
  { icon: Sparkles, title: "Depth Seekers", desc: "Tired of the bar scene. Looking for comfortable venues, art walks, bookstores, and real talks." }
];

export default function AudienceSection() {
  return (
    <div className="w-full bg-white/20 py-32 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          viewport={{ once: true }} 
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-deepOcean mb-4">Who belongs here?</h2>
          <p className="text-xl text-slate-600">Designed primarily for adults 25+ seeking emotional maturity and genuine connection.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/50 border border-white p-8 rounded-[3rem] hover:bg-white/80 transition-colors shadow-sm"
            >
              <item.icon className="w-12 h-12 text-coral mb-6" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}