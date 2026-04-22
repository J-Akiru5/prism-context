/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, signIn, logout } from './lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Database, 
  Terminal, 
  LayoutDashboard, 
  LogOut, 
  Cpu, 
  Activity,
  Plus,
  ArrowRight,
  Code2,
  Menu,
  Box,
  BarChart3,
  Settings,
  ChevronRight
} from 'lucide-react';
import { cn } from './lib/utils';

// Pages - defined here for MVP simplicity
const Landing = () => (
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

      <div className="relative inline-block mb-8">
        <div className="absolute -inset-4 prism-gradient-bg opacity-20 blur-2xl rounded-full animate-pulse" />
        <h1 className="text-7xl md:text-9xl font-light tracking-tighter italic text-white relative">
          PRISM
        </h1>
      </div>

      <h2 className="text-xl md:text-2xl text-white/40 font-light mb-16 max-w-xl mx-auto leading-relaxed">
        Autonomous architectural governance. Eliminate context pollution with high-fidelity agentic memory.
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
    <div className="absolute bottom-12 left-12 flex flex-col gap-2">
      <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
      <span className="text-[8px] uppercase tracking-widest text-white/20 origin-bottom-left -rotate-90 ml-2">PRISM_LABS_2026</span>
    </div>
  </div>
);

const Dashboard = ({ user }: { user: User }) => {
  return (
    <div className="h-screen w-full flex flex-col bg-[#0b0b0c] relative overflow-hidden text-sm font-sans">
      <div className="absolute inset-0 prism-grid opacity-30 pointer-events-none" />
      
      {/* Header */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 z-10 glass">
        <div className="flex items-center gap-4">
          <div className="w-5 h-5 prism-gradient-bg rotate-45" />
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-[0.4em] text-white">PRISM</span>
            <span className="text-[10px] text-white/30 border-l border-white/10 pl-3 uppercase font-bold tracking-widest">
              Context Engine v1.0.4
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-green-500/80 font-mono font-bold tracking-wider uppercase">FIREBASE_SYNCED: ASIA-SE1</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
               <div className="text-[10px] font-bold text-white tracking-widest uppercase truncate max-w-[120px]">{user.displayName}</div>
               <div className="text-[8px] text-white/30 font-mono uppercase">{user.email?.split('@')[0]}</div>
            </div>
            <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center font-bold text-[10px] text-white overflow-hidden">
               {user.photoURL ? <img src={user.photoURL} alt={user.displayName || 'U'} referrerPolicy="no-referrer" /> : user.displayName?.charAt(0) || 'U'}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden z-10">
        {/* Navigation Sidebar */}
        <aside className="w-16 border-r border-white/10 flex flex-col items-center py-8 gap-8 glass">
          <div className="p-2 rounded bg-white/5 text-white active:bg-white/10 cursor-pointer shadow-inner">
            <Menu size={18} />
          </div>
          <div className="p-2 text-white/40 hover:text-white transition-colors cursor-pointer group relative">
            <Box size={18} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Projects</div>
          </div>
          <div className="p-2 text-white/40 hover:text-white transition-colors cursor-pointer group relative">
            <BarChart3 size={18} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Analytics</div>
          </div>
          <div className="p-2 text-white/40 hover:text-white transition-colors cursor-pointer group relative">
            <Terminal size={18} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Console</div>
          </div>
          
          <div className="mt-auto flex flex-col gap-6 items-center">
            <div className="p-2 text-white/40 hover:text-white transition-colors cursor-pointer group relative border-t border-white/10 pt-6">
              <Settings size={18} />
            </div>
            <button 
              onClick={logout}
              className="p-2 text-white/40 hover:text-[#ff3e3e] transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-5xl font-light italic text-white tracking-tighter mb-2">Content Refractions</h2>
              <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.4em]">Governance Control Panel</p>
            </div>
            <button className="px-6 py-3 prism-gradient-bg text-black font-bold text-[10px] rounded uppercase tracking-widest shadow-[0_5px_20px_rgba(0,240,255,0.2)] hover:scale-105 active:scale-95 transition-all">
              Initialize New Prism
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <ProjectCard id="PR-0922" title="Marketing Site" status="Active" color="#00f0ff" />
            <ProjectCard id="PR-0924" title="Alpha API" status="Active" color="#ff007a" />
            <ProjectCard id="PR-0988" title="Partner Hub" status="Drafting" color="#ffffff" isDraft />
          </div>

          <div className="glass border border-white/10 p-6 rounded relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
               <Cpu size={120} />
             </div>
             <div className="flex items-center justify-between mb-8">
               <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">System Latency / Firestore Write Stream</span>
               <div className="flex gap-4 font-mono text-[10px]">
                 <span className="text-white/60">AVG: 4ms</span>
                 <span className="text-green-500">PEAK: 12ms</span>
               </div>
             </div>
             <div className="flex items-end gap-1.5 h-24">
               {[0.4, 0.6, 0.5, 0.9, 0.3, 0.45, 0.7, 0.1, 0.65, 0.5, 0.8, 0.6, 0.3, 0.9, 0.4, 0.7, 0.5, 0.8, 0.2, 0.6].map((v, i) => (
                 <div 
                  key={i} 
                  className={cn(
                    "w-full transition-all duration-500",
                    i % 5 === 0 ? "bg-[#00f0ff]/40" : i % 3 === 0 ? "bg-[#ff007a]/40" : "bg-white/10"
                  )} 
                  style={{ height: `${v * 100}%` }}
                 />
               ))}
             </div>
          </div>
        </section>

        {/* Right Status Sidebar */}
        <aside className="w-80 border-l border-white/10 glass p-6 flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Environment</span>
              <Activity size={12} className="text-white/20" />
            </div>
            <div className="h-[1px] w-full bg-white/10" />
            <div className="space-y-3">
               <StatusItem label="Production Edge" value="ONLINE" color="text-[#00f0ff]" />
               <StatusItem label="Staging Build" value="STABLE" color="text-[#7000ff]" />
               <StatusItem label="Cloud Firestore" value="SYNCED" color="text-green-400" />
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Recent Events</span>
            <div className="h-[1px] w-full bg-white/10" />
            <div className="space-y-4 font-mono text-[10px]">
              <EventLog time="14:22:01" msg="Node_PR-0922 pushed to Cloud" active color="border-[#00f0ff]" />
              <EventLog time="14:19:15" msg="Asset 'mcp_core.ts' synced" />
              <EventLog time="14:15:33" msg="Global CDN invalidation" />
              <EventLog time="14:12:09" msg="Project context reinforced" active color="border-[#ff007a]" />
            </div>
          </div>

          <div className="mt-auto p-6 border border-dashed border-white/10 rounded-lg text-center group hover:border-white/20 transition-colors">
            <p className="text-[10px] text-white/20 italic group-hover:text-white/40">Drag architectural blueprints <br /> to hydrate engine</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

const ProjectCard = ({ id, title, status, color, isDraft }: any) => (
  <div className="h-64 border border-white/10 bg-white/5 p-6 flex flex-col justify-between hover:border-white/30 transition-all cursor-pointer group relative overflow-hidden">
    <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <ChevronRight size={14} className="text-white/40" />
    </div>
    <div className="flex justify-between items-start">
      <span className="text-[10px] font-mono font-bold" style={{ color: color }}>ID: {id}</span>
      <span className={cn(
        "text-[8px] uppercase tracking-widest font-black",
        isDraft ? "text-white/20 italic" : "text-white/40"
      )}>{status}</span>
    </div>
    <div>
      <h3 className="text-3xl text-white font-light group-hover:translate-x-2 transition-transform">{title}</h3>
      <p className="text-white/30 text-[10px] mt-3 line-clamp-2 uppercase tracking-wider leading-relaxed">
        Autonomous governance endpoint for distributed platform assets.
      </p>
    </div>
    <div className="flex gap-1.5 items-center">
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
      <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
    </div>
  </div>
);

const StatusItem = ({ label, value, color }: any) => (
  <div className="flex items-center justify-between">
    <span className="text-white/60 text-xs font-medium">{label}</span>
    <span className={cn("text-[10px] font-bold tracking-wider", color)}>{value}</span>
  </div>
);

const EventLog = ({ time, msg, active, color }: any) => (
  <div className={cn(
    "pl-3 transition-colors",
    active ? cn("border-l-2 text-white/80", color) : "text-white/30"
  )}>
    <span className="mr-2 opacity-50">[{time}]</span>
    {msg}
  </div>
);

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center p-6 prism-grid">
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 prism-gradient-bg rotate-45 animate-spin shadow-[0_0_30px_rgba(0,240,255,0.3)]" />
          <div className="text-white/20 font-bold text-[10px] uppercase tracking-[0.5em] animate-pulse">Initializing Core Engine</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={!user ? <Landing /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}
