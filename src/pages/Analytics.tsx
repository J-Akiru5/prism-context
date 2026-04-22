import { Activity, Zap, Database } from 'lucide-react';
import { cn } from '../lib/utils';
import { StatusItem } from './Dashboard';

export const Analytics = () => {
  return (
    <div className="flex-1 p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-4xl font-light italic text-white tracking-tighter mb-2">Telemetry</h2>
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.4em]">Engine Performance & Throughput</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 border border-white/10 glass">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-bold text-white/40 tracking-widest uppercase">Context Invocations</span>
            <Zap size={14} className="text-[#00f0ff]" />
          </div>
          <div className="text-5xl font-light text-white mb-2">14.2k</div>
          <div className="text-[10px] font-mono text-[#00f0ff] tracking-widest">+12% vs last week</div>
        </div>

        <div className="p-6 border border-white/10 glass">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-bold text-white/40 tracking-widest uppercase">Avg Latency</span>
            <Activity size={14} className="text-[#ff007a]" />
          </div>
          <div className="text-5xl font-light text-white mb-2">4ms</div>
          <div className="text-[10px] font-mono text-[#ff007a] tracking-widest">-2ms optimizations applied</div>
        </div>

        <div className="p-6 border border-white/10 glass">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-bold text-white/40 tracking-widest uppercase">Active Agents</span>
            <Database size={14} className="text-green-500" />
          </div>
          <div className="text-5xl font-light text-white mb-2">128</div>
          <div className="text-[10px] font-mono text-green-500 tracking-widest">Across 3 projects</div>
        </div>
      </div>

      <div className="glass border border-white/10 p-6 rounded relative overflow-hidden h-64">
        <div className="flex items-center justify-between mb-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Throughput Visualization</span>
        </div>
        <div className="flex items-end gap-2 h-32 w-full">
            {Array.from({ length: 40 }).map((_, i) => {
              const height = 20 + Math.random() * 80;
              return (
                <div 
                  key={i} 
                  className={cn(
                    "w-full transition-all duration-500 rounded-t",
                    i > 30 ? "bg-[#00f0ff]/60" : "bg-white/10"
                  )} 
                  style={{ height: `${height}%` }}
                />
              )
            })}
        </div>
      </div>
    </div>
  );
};
