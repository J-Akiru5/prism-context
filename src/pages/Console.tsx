import { TerminalSquare, Circle } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Console = () => {
  const [logs, setLogs] = useState<string[]>([
    "SYNTAXURE_LABS: Prism Engine Booting...",
    "[SYS] Fetching context references -> OK",
    "[DB] Firestore connection established.",
  ]);

  useEffect(() => {
    const messages = [
      "Agent 001 requesting architectural context...",
      "Context provided correctly (Lat: 4ms)",
      "Rule Enforcement: Design patterns validated",
      "Agent 002 synced.",
      "Warning: Token usage optimized via caching",
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLogs(prev => [...prev, `[${new Date().toISOString().substring(11, 19)}] ${messages[i]}`]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full w-full p-8">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-4xl font-light italic text-white tracking-tighter mb-2">Live Console</h2>
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.4em]">Engine Execution Logs</p>
        </div>
      </div>

      <div className="flex-1 bg-black border border-white/10 rounded-sm p-4 font-mono text-[11px] overflow-y-auto custom-scrollbar flex flex-col shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
          <Circle size={10} className="text-[#ff3e3e] fill-current" />
          <Circle size={10} className="text-[#facc15] fill-current" />
          <Circle size={10} className="text-[#22c55e] fill-current" />
          <span className="ml-4 text-white/30 uppercase tracking-widest text-[8px]">bash - prism.exe</span>
        </div>
        
        <div className="flex flex-col gap-1 text-[#00f0ff]/80">
          {logs.map((log, index) => (
            <div key={index} className="flex">
              <span className="text-white/20 select-none mr-4">{(index + 1).toString().padStart(3, '0')}</span>
              <span className={log.includes("Warning") ? "text-[#facc15]" : log.includes("Error") ? "text-[#ff3e3e]" : "text-[#00f0ff]/90"}>
                {log}
              </span>
            </div>
          ))}
          <div className="flex mt-2">
             <span className="text-white/20 select-none mr-4">{(logs.length + 1).toString().padStart(3, '0')}</span>
             <span className="text-white/50 border-r-4 border-white/50 pr-1 animate-pulse">_</span>
          </div>
        </div>
      </div>
    </div>
  );
};
