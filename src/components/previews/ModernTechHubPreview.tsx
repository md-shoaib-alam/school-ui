import React from 'react';
import { Activity, Zap, Cpu, ShieldCheck, Globe, Menu, X } from 'lucide-react';

export default function ModernTechHubPreview({ device = 'desktop' }: { device?: string }) {
  const [currentView, setCurrentView] = React.useState('Home');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';

  const renderContent = () => {
    switch (currentView) {
      case 'Beta Early Access':
        return (
          <div className={`p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in text-slate-100 ${isMobile ? 'pt-10' : ''}`}>
             <div className="text-center space-y-4 md:space-y-6 px-4">
                <div className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[8px] font-black uppercase tracking-[3px] text-cyan-400">Restricted Access</div>
                <h2 className={`${isMobile ? 'text-2xl' : 'text-3xl md:text-5xl'} font-black tracking-tighter text-white`}>Join the Next Iteration</h2>
                <p className={`${isMobile ? 'text-[10px]' : 'text-xs md:text-xl'} text-slate-400 max-w-2xl mx-auto leading-relaxed`}>Request access to the X-MODERN private beta.</p>
             </div>
             <div className={`grid ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-2'} gap-8 pt-4 md:pt-6 px-4`}>
                <div className="bg-white/5 border border-white/10 p-6 md:p-10 rounded-[30px] space-y-6 backdrop-blur-xl text-center lg:text-left">
                   <h3 className="text-lg font-black text-white flex items-center justify-center lg:justify-start gap-3"><ShieldCheck className="text-cyan-400" /> Access Protocol</h3>
                   <div className="space-y-4">
                      <input type="text" className="w-full bg-[#020617] border border-white/10 p-3 rounded-xl outline-none focus:border-cyan-500 transition-all font-mono text-[10px]" placeholder="user_id" />
                      <button className="w-full py-4 bg-cyan-500 text-white font-black uppercase tracking-[3px] rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.3)] text-[8px]">Authorize</button>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'Labs Ecosystem':
        return (
          <div className={`p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-12 animate-fade-in text-center md:text-left px-4 ${isMobile ? 'pt-10' : ''}`}>
             <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-2">
                   <h2 className={`${isMobile ? 'text-2xl' : 'text-3xl md:text-5xl'} font-black tracking-tighter text-white`}>Resource Centers</h2>
                   <p className={`${isMobile ? 'text-[10px]' : 'text-xs md:text-xl'} text-slate-400`}>High-performance computational labs.</p>
                </div>
             </div>
             <div className={`grid ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-6 md:gap-8 pt-6`}>
                {[
                  { t: 'Quantum Computing', i: Cpu, d: 'Solving institutional bottlenecks.' },
                  { t: 'Neural Sync', i: Activity, d: 'Data ingestion systems.' }
                ].map(lab => (
                   <div key={lab.t} className="bg-white/5 border border-white/10 p-8 rounded-[30px] text-center md:text-left">
                      <div className="w-10 h-10 bg-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                         <lab.i size={18} />
                      </div>
                      <h4 className="text-lg font-black text-white mb-2">{lab.t}</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed italic">// {lab.d}</p>
                   </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <>
            <section className={`relative flex items-center justify-center bg-[#0f172a] px-6 ${isMobile ? 'py-20 min-h-[400px]' : 'h-[85vh] min-h-[500px]'}`}>
              <div className="absolute inset-0 bg-transparent opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-700/20 blur-[80px] rounded-full animate-pulse-slow" />
              
              <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-10 relative z-10 px-4">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[8px] font-black uppercase tracking-[3px] text-cyan-400">
                   <Zap size={10} className="fill-cyan-400" /> Platform v4.0.0
                </div>
                <h2 className={`${isMobile ? 'text-3xl' : 'text-3xl md:text-7xl'} font-black tracking-tighter leading-tight text-white`}>Build the world's <br className="hidden md:block" /> <span className="text-cyan-400">advanced</span> learners.</h2>
                <p className={`${isMobile ? 'text-[10px]' : 'text-xs md:text-2xl'} text-slate-400 font-medium leading-relaxed max-w-3xl mx-auto`}>Join the elite global ecosystem of future builders.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
                   <button onClick={() => setCurrentView('Beta Early Access')} className={`px-8 py-3 bg-cyan-500 text-white font-black uppercase tracking-[3px] rounded-xl shadow-[0_15px_40px_rgba(6,182,212,0.3)] transition-all ${isMobile ? 'text-[8px] w-full' : 'text-[10px]'}`}>Launch Career</button>
                   <button onClick={() => setCurrentView('Labs Ecosystem')} className={`px-8 py-3 bg-transparent border-2 border-white/10 text-white font-black uppercase tracking-[3px] rounded-xl hover:bg-white/5 transition-all ${isMobile ? 'text-[8px] w-full' : 'text-[10px]'}`}>Explore Labs</button>
                </div>
              </div>
            </section>

            <section className="py-16 md:py-32 px-6 md:px-10 bg-[#0f172a] border-t border-white/5 relative">
              <div className={`grid gap-6 px-4 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
                {[
                  { t: 'Neural Infra', i: Cpu, d: 'AI labs for cognitive learning.' },
                  { t: 'Cloud Edge', i: Globe, d: 'Global distributed campus.' }
                ].map((f, i) => (
                  <div key={i} className="group p-8 bg-white/5 border border-white/10 rounded-[30px] hover:bg-white/[0.08] transition-all text-center md:text-left">
                     <div className="w-10 h-10 bg-white/5 text-cyan-400 rounded-xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                        <f.i size={20} />
                     </div>
                     <h3 className="text-[7px] font-black uppercase tracking-[4px] text-cyan-400 mb-2 opacity-70">NODE {i + 1}</h3>
                     <h3 className="text-xl font-black mb-3 text-white">{f.t}</h3>
                     <p className="text-[10px] text-slate-400 uppercase tracking-tight">{f.d}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className={`bg-[#0f172a] min-h-full font-sans text-slate-100 animate-fade-in flex flex-col ${isMobile ? 'relative' : ''}`}>
      {/* Tech Header */}
      <header className={`bg-[#0f172a]/80 backdrop-blur-3xl border-b border-white/5 py-3 px-6 flex justify-between items-center sticky top-0 z-50`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => (setCurrentView('Home'), setIsMenuOpen(false))}>
          <div className="w-9 h-9 bg-cyan-500 flex items-center justify-center text-white rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            <Cpu size={18} className="animate-pulse-slow" />
          </div>
          <div className={isMobile ? 'text-left' : ''}>
            <h1 className={`${isMobile ? 'text-sm' : 'text-lg'} font-black tracking-tighter text-white leading-none italic uppercase`}>X-MODERN</h1>
            <p className="text-[7px] uppercase tracking-[3px] font-black text-cyan-400 mt-1 opacity-80">Tech Hub Pro</p>
          </div>
        </div>

        {isMobile ? (
           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-cyan-400">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
        ) : (
          <div className="flex items-center gap-10">
            <nav className="flex items-center gap-10 text-[9px] font-black uppercase tracking-[3px] text-slate-500">
              {['Labs Ecosystem', 'Beta Early Access', 'Careers'].map(nav => (
                <span 
                  key={nav} 
                  className={`cursor-pointer transition-colors ${currentView === nav ? 'text-cyan-400' : 'hover:text-white'}`}
                  onClick={() => setCurrentView(nav)}
                >
                  {nav}
                </span>
              ))}
            </nav>
            <button onClick={() => setCurrentView('Beta Early Access')} className="px-6 py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all">Start Stack</button>
          </div>
        )}

        {/* Search/Mobile Menu Overlay */}
        {isMobile && isMenuOpen && (
           <div className="fixed inset-0 top-[61px] bg-[#020617]/95 backdrop-blur-2xl z-[100] p-10 flex flex-col items-center gap-12 animate-fade-in">
              <nav className="flex flex-col items-center gap-8 text-xl font-black uppercase tracking-[10px] text-white/50">
                {['Labs Ecosystem', 'Beta Early Access', 'Careers'].map(nav => (
                  <span 
                    key={nav} 
                    className={`cursor-pointer transition-colors ${currentView === nav ? 'text-cyan-400' : ''}`}
                    onClick={() => (setCurrentView(nav), setIsMenuOpen(false))}
                  >
                    {nav}
                  </span>
                ))}
              </nav>
              <button 
                onClick={() => (setCurrentView('Beta Early Access'), setIsMenuOpen(false))} 
                className="w-full py-5 bg-cyan-500 text-white font-black uppercase tracking-[5px] rounded-2xl text-[10px] shadow-[0_20px_50px_rgba(6,182,212,0.3)]"
              >
                Launch Protocol
              </button>
           </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-[#0f172a]">
         {renderContent()}
      </main>

      {/* Cyber Footer */}
      <footer className={`bg-[#020617] py-12 px-6 text-white/40 border-t border-white/10 relative mt-auto ${isMobile ? 'text-center' : ''}`}>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        <div className={`flex flex-col ${isMobile ? 'items-center' : 'md:flex-row justify-between items-start'} gap-12 max-w-7xl mx-auto`}>
          <div className="space-y-6">
             <div className="flex items-center gap-3 grayscale opacity-80">
                <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center text-white"><Cpu size={18} /></div>
                <span className="text-base font-black uppercase tracking-[5px] text-white">X-MODERN HUB</span>
             </div>
             <p className="text-[10px] font-medium opacity-40 leading-relaxed max-w-sm italic">Building the next recursive version of educational systems.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
