import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Docs = () => {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white p-8 md:p-16 overflow-y-auto font-sans relative">
      <div className="absolute inset-0 prism-grid opacity-20 pointer-events-none fixed" />
      <div className="max-w-4xl mx-auto relative z-10 glass p-10 md:p-16 rounded-sm border-white/10">
        
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/50 hover:text-white transition-colors mb-12">
          <ArrowLeft size={14} /> Back to Hub
        </Link>

        <h1 className="text-5xl font-light italic mb-8 tracking-tighter">Technical Specifications</h1>
        
        <div className="space-y-12 text-sm leading-relaxed text-white/70">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest border-b border-white/10 pb-2">1. Overview</h2>
            <p>
              The Syntaxure Prism Context Engine acts as an authoritative, memory-persistent governance layer for AI-driven software development. It intercepts probabilistic LLM generations and enforces strict architectural state alignment before allowing code commits.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest border-b border-white/10 pb-2">2. Architecture</h2>
            <p className="mb-4">
              Prism is built upon a high-throughput synchronization model consisting of three core nodes:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-white">The Registry Node:</strong> A NoSQL data store (Firestore) holding the immutable truth of project architectures.</li>
              <li><strong className="text-white">The Evaluation Edge:</strong> Cloud Run instances running geometric constraints against compiled code.</li>
              <li><strong className="text-white">The Client Stream:</strong> A live WebSocket or SSE connection binding the IDE (Cursor, VS Code) to the Registry.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest border-b border-white/10 pb-2">3. Latency Requirements</h2>
            <div className="bg-black/50 p-4 font-mono text-[11px] border border-white/5 rounded">
              {'{'}
              <br/>&nbsp;&nbsp;"system_target": "5ms",
              <br/>&nbsp;&nbsp;"p99_write_stream": "&lt;12ms",
              <br/>&nbsp;&nbsp;"rehydration_speed": "instant"
              <br/>{'}'}
            </div>
          </section>
        </div>

      </div>
    </div>
  );
};
