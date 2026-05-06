import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const interests = ["Coffee Walks", "Board Games", "Live Music", "Wine Tasting", "Book Clubs", "Tech Talks"];

export default function Waitlist() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: '', location: '', interests: [] });

  const toggleInterest = (i) => {
    setData(prev => ({
      ...prev,
      interests: prev.interests.includes(i) 
        ? prev.interests.filter(x => x !== i)
        : [...prev.interests, i]
    }));
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <motion.div 
        layout
        className="glass p-10 rounded-[3rem] w-full max-w-lg relative overflow-hidden"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-3xl font-bold text-deepOcean">Let's get started.</h2>
              <input 
                type="text" 
                placeholder="What's your name?" 
                className="w-full bg-white/40 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-coral text-lg"
                value={data.name}
                onChange={e => setData({...data, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Neighborhood / City" 
                className="w-full bg-white/40 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-coral text-lg"
                value={data.location}
                onChange={e => setData({...data, location: e.target.value})}
              />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                onClick={() => setStep(2)}
                className="bg-coral text-white rounded-full py-4 text-lg font-semibold mt-4"
              >
                Float to next step
              </motion.button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="flex flex-col gap-6 text-center"
            >
              <h2 className="text-3xl font-bold text-deepOcean">What moves you?</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {interests.map((interest, idx) => (
                  <motion.button
                    key={interest}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, delay: idx * 0.2, repeat: Infinity }}
                    onClick={() => toggleInterest(interest)}
                    className={`px-5 py-3 rounded-full transition-colors border ${
                      data.interests.includes(interest) 
                        ? 'bg-deepOcean text-white border-deepOcean' 
                        : 'bg-white/50 border-white/50 text-slate-700 hover:bg-white/80'
                    }`}
                  >
                    {interest}
                  </motion.button>
                ))}
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                onClick={() => setStep(3)}
                className="bg-deepOcean text-white rounded-full py-4 text-lg font-semibold mt-4"
              >
                Complete Profile
              </motion.button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <h2 className="text-4xl font-bold text-deepOcean mb-4">You're in the loop!</h2>
              <p className="text-slate-600">Keep an eye on your inbox. The ripples are expanding.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}