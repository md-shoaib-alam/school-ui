import React from 'react';
import { Terminal, Activity, Zap, Cpu, MousePointer, ShieldCheck, Globe } from 'lucide-react';

export default function ModernTechHubPreview({ device = 'desktop' }: { device?: string }) {
  const [currentView, setCurrentView] = React.useState('Home');
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';

  const renderContent = () => {
    switch (currentView) {
      case 'Beta Early Access':
        return (
          <div className="p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in text-slate-100">
             <div className="text-center space-y-4 md:space-y-6 px-4">
                <div className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-[3px] text-cyan-400">Restricted Access</div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white">Join the Next Iteration</h2>
                <p className="text-xs md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">Request access to the X-MODERN private beta. Gain early entry to the neural learning ecosystem.</p>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 md:pt-6 px-4">
                <div className="bg-white/5 border border-white/10 p-6 md:p-10 rounded-[30px] md:rounded-[40px] space-y-6 md:space-y-8 backdrop-blur-xl text-center lg:text-left">
                   <h3 className="text-xl md:text-2xl font-black text-white flex items-center justify-center lg:justify-start gap-3"><ShieldCheck className="text-cyan-400" /> Access Protocol</h3>
                   <div className="space-y-4">
                      <div className="space-y-2 text-left">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Node ID</label>
                         <input type="text" className="w-full bg-[#020617] border border-white/10 p-4 rounded-xl md:rounded-2xl outline-none focus:border-cyan-500 transition-all font-mono text-xs md:text-sm" placeholder="user_admin_01" />
                      </div>
                      <div className="space-y-2 text-left">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security Clearance</label>
                         <select className="w-full bg-[#020617] border border-white/10 p-4 rounded-xl md:rounded-2xl outline-none focus:border-cyan-500 transition-all text-xs md:text-sm appearance-none">
                            <option>Level 01: Core Learner</option>
                            <option>Level 02: Research Developer</option>
                            <option>Level 03: System Architect</option>
                         </select>
                      </div>
                      <button className="w-full py-4 md:py-5 bg-cyan-500 text-white font-black uppercase tracking-[3px] rounded-xl md:rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-[1.02] transition-transform text-[10px] md:text-xs">Authorize Request</button>
                   </div>
                </div>
                <div className="space-y-6 md:space-y-8 p-6 md:p-10 text-center lg:text-left">
                   <div className="space-y-4">
                      <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[5px] text-cyan-400">Requirements</h4>
                      <p className="text-xs md:text-sm text-slate-400 leading-relaxed">Stable neural link, 128GB cache, and terminal environment.</p>
                   </div>
                   <div className="p-6 md:p-8 border-l-2 border-cyan-500 bg-cyan-500/5 rounded-r-3xl space-y-2">
                      <h4 className="text-sm font-black text-white">Why Beta?</h4>
                      <p className="text-[10px] md:text-xs text-slate-500 leading-loose">Help us debug the reality of education. Every node strengthens the grid.</p>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'Labs Ecosystem':
        return (
          <div className="p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-12 md:space-y-16 animate-fade-in text-center md:text-left px-4">
             <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-0">
                <div className="space-y-2 md:space-y-4">
                   <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white">Resource Centers</h2>
                   <p className="text-xs md:text-xl text-slate-400">High-performance computational labs for every discipline.</p>
                </div>
                <div className="flex gap-2">
                   <div className="w-8 md:w-12 h-1 bg-cyan-500" />
                   <div className="w-8 md:w-12 h-1 bg-white/10" />
                   <div className="w-8 md:w-12 h-1 bg-white/10" />
                </div>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pt-6">
                {[
                  { t: 'Quantum Computing', i: Cpu, d: 'Solving institutional bottlenecks with recursive logic.', v: '8 Nodes Active' },
                  { t: 'Neural Sync', i: Activity, d: 'Direct brain-to-curriculum data ingestion systems.', v: '99% Integrity' },
                  { t: 'Edge Infrastructure', i: Globe, d: 'Distributed learning nodes across 12 countries.', v: 'Tier 1 Region' }
                ].map(lab => (
                   <div key={lab.t} className="bg-white/5 border border-white/10 p-8 rounded-[30px] md:rounded-[40px] hover:bg-white/[0.08] transition-all group border-b-4 border-b-cyan-500/50 shadow-2xl">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-500/20 text-cyan-400 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-10 group-hover:bg-cyan-500 group-hover:text-white transition-all mx-auto md:mx-0">
                         <lab.i size={20} />
                      </div>
                      <h4 className="text-xl font-black text-white mb-2 md:mb-3">{lab.t}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4 md:mb-6 italic opacity-70 group-hover:opacity-100 transition-opacity whitespace-pre-wrap tracking-tighter">// {lab.d}</p>
                      <div className="pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between">
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Status</span>
                         <span className="text-[9px] font-black uppercase tracking-widest text-cyan-400">{lab.v}</span>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <>
            {/* Futuristic Hero */}
            <section className="relative h-[85vh] min-h-[500px] overflow-hidden flex items-center justify-center bg-[#0f172a] px-6">
              <div className="absolute inset-0 bg-transparent opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-700/20 blur-[80px] md:blur-[150px] rounded-full animate-pulse-slow" />
              
              <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-10 relative z-10 px-4">
                <div className="inline-flex items-center gap-2 md:gap-3 bg-white/5 border border-white/10 px-4 md:px-6 py-2 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-[3px] md:tracking-[4px] text-cyan-400 shadow-2xl backdrop-blur-xl">
                   <Zap size={12} className="fill-cyan-400" /> Platform v4.0.0 Now Ready
                </div>
                <h2 className="text-3xl md:text-7xl font-black tracking-tighter leading-tight text-white max-w-4xl mx-auto">Build the world's <br className="hidden md:block" /> most <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]">advanced</span> learners.</h2>
                <p className="text-xs md:text-2xl text-slate-400 font-medium leading-relaxed max-w-3xl mx-auto">Join the elite global ecosystem of future builders, thinkers, and innovators in tech.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 pt-6">
                   <button onClick={() => setCurrentView('Beta Early Access')} className="px-8 md:px-12 py-3 md:py-5 bg-cyan-500 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[3px] rounded-xl md:rounded-2xl shadow-[0_15px_40px_rgba(6,182,212,0.3)] hover:translate-y-[-3px] transition-all">Launch Career</button>
                   <button onClick={() => setCurrentView('Labs Ecosystem')} className="px-8 md:px-12 py-3 md:py-5 bg-transparent border-2 border-white/10 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[3px] rounded-xl md:rounded-2xl hover:bg-white/5 transition-all">Explore Labs</button>
                </div>
              </div>
            </section>

            {/* Interactive Feature Cards */}
            <section className="py-16 md:py-32 px-6 md:px-10 bg-[#0f172a] border-t border-white/5 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 px-4">
                {[
                  { t: 'Neural Infra', i: Cpu, d: 'Full-stack AI labs for cognitive learning.', c: 'cyan' },
                  { t: 'Decentral Ops', i: Terminal, d: 'Governance training systems.', c: 'blue' },
                  { t: 'Biotech Sync', i: Activity, d: 'Merging human biology with computation.', c: 'indigo' },
                  { t: 'Cloud Edge', i: Globe, d: 'Global distributed campus architecture.', c: 'cyan' }
                ].map((f, i) => (
                  <div key={i} className="group p-8 bg-white/5 border border-white/10 rounded-[30px] md:rounded-[40px] hover:bg-white/[0.08] hover:border-cyan-500/30 transition-all cursor-pointer relative overflow-hidden active:scale-95 shadow-2xl text-center md:text-left">
                     <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/10 blur-[40px] group-hover:bg-cyan-500/20 transition-all" />
                     <div className="w-12 h-12 bg-white/5 text-cyan-400 rounded-xl flex items-center justify-center mb-6 md:mb-10 group-hover:bg-cyan-500 group-hover:text-white transition-all mx-auto md:mx-0">
                        <f.i size={24} />
                     </div>
                     <h3 className="text-[8px] font-black uppercase tracking-[4px] text-cyan-400 mb-2 md:mb-4 opacity-70 group-hover:opacity-100 transition-opacity">NODE {i + 1}</h3>
                     <h3 className="text-xl md:text-3xl font-black mb-4 md:mb-6 text-white leading-tight">{f.t}</h3>
                     <p className="text-xs md:text-lg text-slate-400 leading-relaxed font-medium group-hover:text-slate-100 transition-colors uppercase tracking-tight">{f.d}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className={`bg-[#0f172a] min-h-full font-sans text-slate-100 animate-fade-in selection:bg-cyan-500 selection:text-white flex flex-col ${isMobile ? 'text-[12px]' : ''}`}>
      {/* Tech Header */}
      <header className={`bg-[#0f172a]/80 backdrop-blur-3xl border-b border-white/5 py-4 px-6 flex ${isMobile ? 'flex-col text-center' : 'md:flex-row justify-between items-center'} gap-4 sticky top-0 z-50`}>
        <div className="flex items-center justify-center gap-3 cursor-pointer" onClick={() => setCurrentView('Home')}>
          <div className="w-9 h-9 bg-cyan-500 flex items-center justify-center text-white rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            <Cpu size={18} className="animate-pulse-slow" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter text-white leading-none italic uppercase">X-MODERN</h1>
            <p className="text-[8px] uppercase tracking-[3px] font-black text-cyan-400 mt-1 opacity-80">Tech Hub Pro</p>
          </div>
        </div>
        <nav className={`flex flex-wrap justify-center gap-6 ${isMobile ? 'text-[8px]' : 'md:gap-10 text-[9px]'} font-black uppercase tracking-[3px] text-slate-500`}>
          {['Beta Early Access', 'Labs Ecosystem', 'Web3 Careers'].map(nav => (
            <span 
              key={nav} 
              className={`cursor-pointer transition-colors ${currentView === nav ? 'text-cyan-400' : 'hover:text-white'}`}
              onClick={() => setCurrentView(nav)}
            >
              {nav}
            </span>
          ))}
        </nav>
        <button onClick={() => setCurrentView('Beta Early Access')} className={`px-6 py-2 bg-white text-black font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all shadow-2xl ${isMobile ? 'text-[8px] w-full' : 'text-[9px]'}`}>Start Stack</button>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-[#0f172a]">
         {renderContent()}
      </main>

      {/* Cyber Footer */}
      <footer className={`bg-[#020617] py-12 px-6 text-white/40 border-t border-white/10 overflow-hidden relative mt-auto ${isMobile ? 'text-center' : ''}`}>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        <div className={`flex flex-col ${isMobile ? 'items-center' : 'md:flex-row justify-between items-start'} gap-12 max-w-7xl mx-auto relative z-10`}>
          <div className="space-y-6">
             <div className="flex items-center justify-center md:justify-start gap-3 grayscale opacity-80 cursor-pointer" onClick={() => setCurrentView('Home')}>
                <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center text-white"><Cpu size={18} /></div>
                <span className="text-base font-black uppercase tracking-[5px] text-white">X-MODERN HUB</span>
             </div>
             <p className="text-xs font-medium opacity-40 leading-relaxed max-w-sm italic">Building the next recursive version of educational systems for high-density environments.</p>
          </div>
          <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3'} gap-10 md:gap-20`}>
             {['Platform', 'Ecosystem', 'Social'].map(s => (
               <div key={s} className="space-y-4">
                  <h5 className="text-[10px] font-black uppercase tracking-[5px] text-cyan-400">{s}</h5>
                  <ul className="text-[9px] font-black uppercase tracking-widest leading-loose opacity-60 space-y-2">
                     <li>Node Registry</li>
                     <li>Terminal Entry</li>
                     <li>Auth Protocols</li>
                  </ul>
               </div>
             ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
