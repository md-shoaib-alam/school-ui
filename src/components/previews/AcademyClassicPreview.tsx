import React from 'react';
import { Layout, Book, Users, Calendar, Menu, X } from 'lucide-react';

export default function AcademyClassicPreview({ device = 'desktop' }: { device?: string }) {
  const [currentView, setCurrentView] = React.useState('Home');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';
  const isSmall = isMobile || isTablet;

  const renderContent = () => {
    switch (currentView) {
      case 'Admission':
        return (
          <div className={`p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in text-slate-800 ${isMobile ? 'pt-10' : ''}`}>
             <div className="text-center space-y-4 px-4">
                <h2 className={`font-black text-blue-900 leading-tight ${isMobile ? 'text-xl' : 'text-3xl lg:text-4xl'}`}>Join our Tradition of Excellence</h2>
                <p className={`${isMobile ? 'text-[10px]' : 'text-lg'} text-slate-500 max-w-2xl mx-auto`}>Applications are now open for the 2024-2025 session.</p>
             </div>
             <div className={`grid ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2'} gap-8 md:gap-12 px-4`}>
                <div className={`space-y-6 ${isMobile ? 'text-center' : 'md:text-left'}`}>
                   <h3 className={`${isMobile ? 'text-sm' : 'text-xl'} font-bold border-b pb-2 text-slate-700`}>Admission Process</h3>
                   <ul className="space-y-4">
                      {[
                        { s: 'I', t: 'Online Inquiry' },
                        { s: 'II', t: 'Evaluation' },
                        { s: 'III', t: 'Interview' },
                        { s: 'IV', t: 'Enrollment' }
                      ].map(step => (
                        <li key={step.s} className="flex gap-4 items-center">
                           <span className="w-6 h-6 rounded-full bg-blue-900 flex items-center justify-center text-white text-[10px] font-bold shrink-0">{step.s}</span>
                           <span className="text-slate-700 font-medium text-[10px] md:text-sm">{step.t}</span>
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                   <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-700 mb-6 font-serif">Quick Inquiry</h3>
                   <div className="space-y-4">
                      <input type="text" placeholder="Full Name" className="w-full p-2.5 rounded-lg border border-slate-300 outline-none focus:border-blue-900 bg-white text-[10px] md:text-sm" />
                      <input type="email" placeholder="Email" className="w-full p-2.5 rounded-lg border border-slate-300 outline-none focus:border-blue-900 bg-white text-[10px] md:text-sm" />
                      <button className="w-full py-3 bg-blue-900 text-white font-black uppercase tracking-widest rounded-lg transition-all text-[8px] md:text-[10px]">Send Probe</button>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'Academics':
        return (
          <div className={`p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in ${isMobile ? 'pt-10' : ''}`}>
             <div className="text-center space-y-4 px-4">
                <h2 className={`${isMobile ? 'text-xl' : 'text-4xl'} font-black text-blue-900`}>Academic Ecosystem</h2>
                <p className={`${isMobile ? 'text-[10px]' : 'text-lg'} text-slate-500`}>Rigorous, globally-aligned curriculum.</p>
             </div>
             <div className={`grid ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2'} gap-6 md:gap-8 px-4`}>
                {[
                  { t: 'Science', d: 'Advanced STEM programs.', i: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80' },
                  { t: 'Arts', d: 'Visual arts training.', i: 'https://images.unsplash.com/photo-1460661419201-fd4cecea8f82?w=800&q=80' }
                ].map(dept => (
                   <div key={dept.t} className="bg-white border rounded-2xl overflow-hidden shadow-sm">
                      <div className="w-full h-32 bg-cover bg-center" style={{ backgroundImage: `url(${dept.i})` }} />
                      <div className="p-4 text-center">
                         <h4 className="text-sm font-bold uppercase">{dept.t}</h4>
                         <p className="text-[10px] text-slate-500">{dept.d}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <>
            <section className={`relative py-12 md:py-32 px-6 md:px-12 bg-slate-50 border-b border-slate-200 text-slate-800 ${isMobile ? 'py-16' : ''}`}>
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
              <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-10 relative z-10 px-4">
                <div className={`w-12 h-1 bg-blue-900 mx-auto ${isMobile ? 'w-8' : ''}`} />
                <h2 className={`font-black tracking-tight leading-tight md:leading-none text-slate-800 ${isMobile ? 'text-2xl' : 'text-6xl'}`}>
                  Upholding <span className="text-blue-900 italic">Traditions</span>, Building Futures.
                </h2>
                <p className={`${isMobile ? 'text-[10px]' : 'text-xl'} text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto`}>Ranked #1 for regional academic excellence for over two decades.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                   <button onClick={() => setCurrentView('Academics')} className={`px-8 py-3 bg-blue-900 text-white font-black uppercase tracking-[2px] rounded shadow-2xl hover:bg-blue-800 transition-all ${isMobile ? 'text-[8px] w-full' : 'text-[11px]'}`}>Explore Curriculum</button>
                   <button className={`px-8 py-3 border-2 border-slate-300 text-slate-500 font-black uppercase tracking-[2px] rounded hover:bg-white transition-all ${isMobile ? 'text-[8px] w-full' : 'text-[11px]'}`}>Virtual Tour</button>
                </div>
              </div>
            </section>

            <section className={`py-12 md:py-24 px-6 md:px-24 bg-white grid gap-8 md:gap-12 border-b border-slate-100 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {[
                { t: 'Distinguished Faculty', i: Users, d: 'Experts in their fields.' },
                { t: 'Advanced Research', i: Book, d: 'Leading regional innovation.' },
                { t: 'Alumnae Network', i: Calendar, d: 'Global connections.' }
              ].map((f, i) => (
                <div key={i} className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-all">
                  <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-900 group-hover:text-white transition-all">
                    <f.i size={20} />
                  </div>
                  <h3 className={`font-black mb-3 text-slate-800 ${isMobile ? 'text-sm' : 'text-xl'}`}>{f.t}</h3>
                  <p className={`${isMobile ? 'text-[9px]' : 'text-base'} text-slate-500 font-medium`}>{f.d}</p>
                </div>
              ))}
            </section>
          </>
        );
    }
  };

  return (
    <div className={`bg-white min-h-full font-serif text-slate-900 animate-fade-in shadow-2xl flex flex-col ${isMobile ? 'relative' : ''}`}>
      {/* Academy Header */}
      <header className={`bg-white border-b border-slate-100 py-3 px-6 flex justify-between items-center sticky top-0 z-50 ${isMobile ? 'bg-white/90 backdrop-blur-md' : ''}`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => (setCurrentView('Home'), setIsMenuOpen(false))}>
          <div className="w-9 h-9 bg-blue-900 flex items-center justify-center text-white rounded-lg shadow-lg">
            <Layout size={18} />
          </div>
          <div className={isMobile ? 'text-left' : ''}>
            <h1 className={`${isMobile ? 'text-sm' : 'text-lg'} font-black tracking-tight text-blue-900 leading-none`}>ACADEMY CLASSIC</h1>
            <p className="text-[7px] uppercase tracking-widest font-black text-slate-400 mt-1">since 1954</p>
          </div>
        </div>

        {isMobile ? (
           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-blue-900">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
        ) : (
          <div className="flex items-center gap-8">
            <nav className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
              {['Admission', 'Academics', 'Faculty', 'Campus Life'].map(nav => (
                <span 
                  key={nav} 
                  className={`cursor-pointer transition-colors ${currentView === nav ? 'text-blue-700 underline' : 'hover:text-blue-900'}`}
                  onClick={() => setCurrentView(nav)}
                >
                  {nav}
                </span>
              ))}
            </nav>
            <button onClick={() => setCurrentView('Admission')} className="px-5 py-2 bg-blue-900 text-white font-black uppercase tracking-widest rounded text-[9px] shadow-lg shadow-blue-900/10 hover:bg-blue-800 transition-all">Apply Now</button>
          </div>
        )}

        {/* Full Mobile Menu Overlay */}
        {isMobile && isMenuOpen && (
           <div className="fixed inset-0 top-[61px] bg-blue-950/95 backdrop-blur-xl z-[100] p-10 flex flex-col items-center gap-10 animate-fade-in">
              <nav className="flex flex-col items-center gap-8 text-lg font-black uppercase tracking-[5px] text-white/50">
                {['Admission', 'Academics', 'Faculty', 'Campus Life'].map(nav => (
                  <span 
                    key={nav} 
                    className={`cursor-pointer transition-colors ${currentView === nav ? 'text-white translate-x-2' : ''}`}
                    onClick={() => (setCurrentView(nav), setIsMenuOpen(false))}
                  >
                    {nav}
                  </span>
                ))}
              </nav>
              <button 
                onClick={() => (setCurrentView('Admission'), setIsMenuOpen(false))} 
                className="w-full py-4 bg-blue-900 text-white font-black uppercase tracking-widest rounded-xl text-xs shadow-2xl"
              >
                Apply Now
              </button>
           </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 bg-white">
         {renderContent()}
      </main>

      {/* Footer */}
      <footer className={`bg-slate-900 py-10 px-6 text-white/40 border-t border-white/5 text-center ${isMobile ? 'space-y-6' : 'md:text-left'} mt-auto`}>
        <div className={`flex flex-col ${isMobile ? 'items-center' : 'md:flex-row justify-between items-center'} gap-8 max-w-6xl mx-auto`}>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-blue-800 rounded flex items-center justify-center text-white"><Layout size={18} /></div>
             <span className="text-sm font-black uppercase tracking-widest text-white/60">Academy Classic</span>
          </div>
          <p className="text-[8px] font-bold uppercase tracking-widest leading-loose">
            123 Heritage Lane, Cambridge • Admissions: +1-800-ACADEMY <br className={isMobile ? 'hidden' : 'hidden md:block'} />
            © 1954-2024 Educational Excellence Trust
          </p>
        </div>
      </footer>
    </div>
  );
}
