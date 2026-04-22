import { Cpu, Activity, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useOutletContext } from 'react-router-dom';
import { User } from 'firebase/auth';

export const Dashboard = () => {
  const { user } = useOutletContext<{ user: User }>();

  return (
    <div className="flex h-full w-full">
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
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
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
      <aside className="w-80 border-l border-white/10 glass p-6 flex flex-col gap-8 hidden xl:flex">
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
  );
};

export const ProjectCard = ({ id, title, status, color, isDraft }: any) => (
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

export const StatusItem = ({ label, value, color }: any) => (
  <div className="flex items-center justify-between">
    <span className="text-white/60 text-xs font-medium">{label}</span>
    <span className={cn("text-[10px] font-bold tracking-wider", color)}>{value}</span>
  </div>
);

export const EventLog = ({ time, msg, active, color }: any) => (
  <div className={cn(
    "pl-3 transition-colors",
    active ? cn("border-l-2 text-white/80", color) : "text-white/30"
  )}>
    <span className="mr-2 opacity-50">[{time}]</span>
    {msg}
  </div>
);
