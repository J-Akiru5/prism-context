import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { signIn } from '../lib/firebase';
import { Logo } from '../components/Logo';

export const Landing = () => (
  <div className="min-h-screen bg-[#0b0b0c] prism-grid relative overflow-hidden flex flex-col items-center justify-center p-6">
    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#00f0ff]/5 to-transparent pointer-events-none" />
    
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="z-10 text-center max-w-4xl"
    >
      <div className="inline-flex items-center gap-3 px-4 py-2 glass rounded mb-12">
        <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/60">Core Sync: ACTIVE</span>
      </div>

      <div className="relative inline-block mb-8 flex flex-col items-center justify-center">
        <div className="absolute -inset-4 prism-gradient-bg opacity-20 blur-2xl rounded-full animate-pulse pointer-events-none" />
        <Logo className="w-32 h-32 mb-6" />
        <h1 className="text-6xl md:text-8xl font-light tracking-tighter italic text-white relative">
          SYNTAXURE
        </h1>
      </div>

      <h2 className="text-lg md:text-xl text-white/40 font-light mb-16 max-w-xl mx-auto leading-relaxed">
        Prism Context Engine. Eliminate context pollution with high-fidelity agentic memory and autonomous governance.
      </h2>

      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <button 
          onClick={signIn}
          className="px-10 py-4 prism-gradient-bg text-black font-bold text-sm rounded shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
        >
          Initialize Sync
        </button>
        <Link 
          to="/docs" 
          className="text-white/40 hover:text-white transition-colors text-xs uppercase tracking-[0.2em] font-bold border-b border-white/10 pb-1"
        >
          Technical Specs (v1.0.4)
        </Link>
      </div>
    </motion.div>

    {/* Decorative Elements */}
    <div className="absolute bottom-12 left-12 flex flex-col gap-2 pointer-events-none">
      <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
      <span className="text-[8px] uppercase tracking-widest text-white/20 origin-bottom-left -rotate-90 ml-2">SYNTAXURE_LABS_2026</span>
    </div>
  </div>
);
