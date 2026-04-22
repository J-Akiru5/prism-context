import { Cpu, Plus } from 'lucide-react';
import { ProjectCard } from './Dashboard';

export const Projects = () => {
  return (
    <div className="flex-1 p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-4xl font-light italic text-white tracking-tighter mb-2">Architectural Scopes</h2>
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.4em]">Project Directory & Rulesets</p>
        </div>
        <button className="h-10 px-6 prism-gradient-bg text-black font-bold text-[10px] rounded uppercase tracking-widest shadow-[0_5px_20px_rgba(0,240,255,0.2)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
          <Plus size={14} /> Initialize Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ProjectCard id="PR-0922" title="Marketing Site" status="Active" color="#00f0ff" />
        <ProjectCard id="PR-0924" title="Alpha API" status="Active" color="#ff007a" />
        <ProjectCard id="PR-0988" title="Partner Hub" status="Drafting" color="#ffffff" isDraft />
        
        <div className="h-64 border border-dashed border-white/20 bg-transparent flex flex-col items-center justify-center hover:border-[#00f0ff] transition-all cursor-pointer group rounded-sm p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#00f0ff]/10 transition-all">
                <Cpu className="text-white/40 group-hover:text-[#00f0ff]" size={20} />
            </div>
            <h3 className="text-sm text-white font-bold tracking-widest uppercase mb-2">New Node</h3>
            <p className="text-[10px] text-white/40 uppercase tracking-wider">Deploy a new context boundary</p>
        </div>
      </div>
    </div>
  );
};
