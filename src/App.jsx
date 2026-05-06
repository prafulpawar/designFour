import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Waitlist from './pages/Waitlist';
import Legal from './pages/Legal';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import About from './pages/About';

function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-peach rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      <div className="absolute bottom-[-20%] left-[20%] w-[30rem] h-[30rem] bg-coral rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 px-6 py-4">
      <div className="max-w-6xl mx-auto glass rounded-full px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-deepOcean">CircleFlow</Link>
        <div className="flex gap-6 items-center font-medium text-sm text-slate-600">
          <Link to="/about" className="hover:text-coral transition-colors">Story</Link>
          {/* <Link to="/faq" className="hover:text-coral transition-colors">FAQ</Link> */}
          <Link to="/contact" className="hover:text-coral transition-colors">Say Hi</Link>
          <Link to="/waitlist">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="bg-deepOcean text-white px-5 py-2 rounded-full shadow-lg"
            >
              Join Waitlist
            </motion.button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AmbientBackground />
      <Navbar />
      <div className="pt-28 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/waitlist" element={<Waitlist />} />
          <Route path="/privacy" element={<Legal title="Privacy Policy" />} />
          <Route path="/terms" element={<Legal title="Terms of Service" />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}