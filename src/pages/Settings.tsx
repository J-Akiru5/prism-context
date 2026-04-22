import { Save } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { User } from 'firebase/auth';

export const Settings = () => {
  const { user } = useOutletContext<{ user: User }>();

  return (
    <div className="flex-1 p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-4xl font-light italic text-white tracking-tighter mb-2">Engine Configuration</h2>
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.4em]">Global Settings & API Keys</p>
        </div>
        <button className="h-10 px-6 prism-gradient-bg text-black font-bold text-[10px] rounded uppercase tracking-widest shadow-[0_5px_20px_rgba(0,240,255,0.2)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
          <Save size={14} /> Save Configuration
        </button>
      </div>

      <div className="max-w-3xl space-y-8">
        <section className="glass border border-white/10 p-8 rounded-sm">
          <h3 className="text-lg font-light text-white mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Profile</h3>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-16 h-16 rounded border border-white/20 flex items-center justify-center overflow-hidden bg-black/50">
              {user.photoURL ? <img src={user.photoURL} alt="Avatar" /> : <span className="text-2xl text-white/50">{user.displayName?.charAt(0)}</span>}
            </div>
            <div>
              <div className="text-white font-bold">{user.displayName}</div>
              <div className="text-white/40 text-xs font-mono">{user.email}</div>
            </div>
          </div>
        </section>

        <section className="glass border border-white/10 p-8 rounded-sm">
          <h3 className="text-lg font-light text-white mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Agentic API Connections</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Gemini API Key</label>
              <input 
                type="password" 
                defaultValue="********************************"
                className="w-full bg-black/50 border border-white/10 rounded px-4 py-2 text-xs font-mono text-white/80 focus:outline-none focus:border-[#00f0ff] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Anthropic Edge Key (Optional)</label>
              <input 
                type="password" 
                placeholder="sk-ant-..."
                className="w-full bg-black/50 border border-white/10 rounded px-4 py-2 text-xs font-mono text-white/80 focus:outline-none focus:border-[#00f0ff] transition-colors"
              />
            </div>
          </div>
        </section>

        <section className="glass border border-white/10 p-8 rounded-sm">
          <h3 className="text-lg font-light text-white mb-6 uppercase tracking-widest border-b border-white/5 pb-2">System Behaviors</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-white/80 font-mono">Strict Architectural Enforcement</span>
              <div className="w-10 h-5 bg-[#00f0ff]/20 border border-[#00f0ff] rounded-full flex items-center p-0.5 cursor-pointer">
                <div className="w-4 h-4 bg-[#00f0ff] rounded-full translate-x-5" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-white/80 font-mono">Real-time IDE Sync Stream</span>
              <div className="w-10 h-5 bg-[#00f0ff]/20 border border-[#00f0ff] rounded-full flex items-center p-0.5 cursor-pointer">
                <div className="w-4 h-4 bg-[#00f0ff] rounded-full translate-x-5" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
