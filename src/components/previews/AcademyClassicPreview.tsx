import React from 'react';
import { Layout, Book, Users, Calendar, ArrowRight } from 'lucide-react';

export default function AcademyClassicPreview({ device = 'desktop' }: { device?: string }) {
  const [currentView, setCurrentView] = React.useState('Home');
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';
  const isSmall = isMobile || isTablet;

  const renderContent = () => {
    switch (currentView) {
      case 'Admission':
        return (
          <div className="p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in text-slate-800">
             <div className="text-center space-y-4 px-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-blue-900 leading-tight">Join our Tradition of Excellence</h2>
                <p className="text-xs md:text-lg text-slate-500 max-w-2xl mx-auto">Applications are now open for the 2024-2025 academic session. Follow the steps below to secure your future.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-4">
                <div className="space-y-6 text-center md:text-left">
                   <h3 className="text-lg md:text-xl font-bold border-b pb-2 text-slate-700">Admission Process</h3>
                   <ul className="space-y-4">
                      {[
                        { s: 'I', t: 'Submit Online Inquiry' },
                        { s: 'II', t: 'Institutional Evaluation' },
                        { s: 'III', t: 'Personal Interview' },
                        { s: 'IV', t: 'Final Enrollment' }
                      ].map(step => (
                        <li key={step.s} className="flex gap-4 items-center md:items-start">
                           <span className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-white text-xs font-bold shrink-0">{step.s}</span>
                           <span className="text-slate-700 font-medium text-xs md:text-sm">{step.t}</span>
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                   <h3 className="text-lg font-bold mb-6 text-slate-700 uppercase tracking-widest text-[9px] md:text-[10px]">Quick Inquiry</h3>
                   <div className="space-y-4">
                      <input type="text" placeholder="Student Full Name" className="w-full p-3 rounded-lg border border-slate-300 outline-none focus:border-blue-900 bg-white text-xs md:text-sm" />
                      <input type="email" placeholder="Parent Email" className="w-full p-3 rounded-lg border border-slate-300 outline-none focus:border-blue-900 bg-white text-xs md:text-sm" />
                      <select className="w-full p-3 rounded-lg border border-slate-300 outline-none focus:border-blue-900 bg-white text-xs md:text-sm">
                         <option>Select Grade of Interest</option>
                         <option>Kindergarten</option>
                         <option>Middle School</option>
                         <option>High School</option>
                      </select>
                      <button className="w-full py-3 md:py-4 bg-blue-900 text-white font-black uppercase tracking-widest rounded-lg shadow-xl shadow-blue-200 hover:bg-blue-800 transition-all text-[10px] md:text-xs">Download Prospectus</button>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'Academics':
        return (
          <div className="p-4 md:p-12 lg:p-20 max-w-7xl mx-auto space-y-8 md:space-y-12 animate-fade-in text-slate-800">
             <div className="text-center space-y-4 px-4">
                <h2 className="text-2xl md:text-4xl font-black text-blue-900 leading-tight">Our Academic Ecosystem</h2>
                <p className="text-xs md:text-lg text-slate-500">Rigorous, globally-aligned curriculum for the creators of tomorrow.</p>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 px-4">
                {[
                  { t: 'Humanities', d: 'Fostering critical thinking through history and literature.', i: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=800&q=80' },
                  { t: 'Science', d: 'Advanced STEM programs with modern laboratory access.', i: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80' },
                  { t: 'Fine Arts', d: 'Visual arts, performance, and music conservatory training.', i: 'https://images.unsplash.com/photo-1460661419201-fd4cecea8f82?w=800&q=80' },
                  { t: 'Athletics', d: 'Championship-level athletic programs and wellness.', i: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80' }
                ].map(dept => (
                   <div key={dept.t} className="bg-white group overflow-hidden border border-slate-200 rounded-2xl flex flex-col shadow-sm hover:shadow-md transition-all">
                      <div className="w-full h-40 sm:h-48 bg-cover bg-center" style={{ backgroundImage: `url(${dept.i})` }} />
                      <div className="p-5 md:p-6 space-y-2 text-center md:text-left">
                         <h4 className="text-lg md:text-xl font-bold group-hover:text-blue-900 transition-colors uppercase tracking-tight">{dept.t}</h4>
                         <p className="text-[9px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none">Research Hub</p>
                         <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{dept.d}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <>
            {/* Traditional Hero */}
            <section className="relative py-12 md:py-32 px-6 md:px-12 bg-slate-50 border-b border-slate-200 text-slate-800">
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
              <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-10 relative z-10 px-4">
                <div className="w-12 md:w-20 h-1 bg-blue-900 mx-auto" />
                <h2 className="text-2xl md:text-6xl font-black tracking-tight leading-tight md:leading-none text-slate-800">Upholding <span className="text-blue-900 italic">Traditions</span>, Building Futures.</h2>
                <p className="text-xs md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">Ranked #1 for regional academic excellence for over two decades. Join our community of lifelong learners.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                   <button onClick={() => setCurrentView('Academics')} className="px-8 md:px-10 py-3 md:py-4 bg-blue-900 text-white text-[10px] md:text-[11px] font-black uppercase tracking-[2px] rounded shadow-2xl hover:bg-blue-800 transition-all">Explore Curriculum</button>
                   <button className="px-8 md:px-10 py-3 md:py-4 border-2 border-slate-300 text-slate-500 text-[10px] md:text-[11px] font-black uppercase tracking-[2px] rounded hover:bg-white transition-all">Virtual Tour</button>
                </div>
              </div>
            </section>

            {/* Grid Features */}
            <section className="py-12 md:py-24 px-6 md:px-24 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 border-b border-slate-100 text-slate-800">
              {[
                { t: 'Distinguished Faculty', i: Users, d: 'Experts in their fields committed to student success.' },
                { t: 'Advanced Research', i: Book, d: 'Leading regional innovation across multiple disciplines.' },
                { t: 'Events & Alumnae', i: Calendar, d: 'A global network spanning over 50 countries.' }
              ].map((f, i) => (
                <div key={i} className="text-center group p-6 md:p-8 rounded-2xl hover:bg-slate-50 transition-all cursor-default">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-blue-900 group-hover:text-white transition-all shadow-sm">
                    <f.i size={28} />
                  </div>
                  <h3 className="text-lg md:text-2xl font-black mb-3 md:mb-4 text-slate-800">{f.t}</h3>
                  <p className="text-xs md:text-base text-slate-500 leading-relaxed font-medium">{f.d}</p>
                </div>
              ))}
            </section>
          </>
        );
    }
  };

  return (
    <div className={`bg-white min-h-full font-serif text-slate-900 animate-fade-in shadow-2xl flex flex-col ${isMobile ? 'text-[12px]' : ''}`}>
      {/* Academy Header */}
      <header className={`bg-white border-b border-slate-100 py-4 px-6 flex ${isMobile ? 'flex-col text-center' : 'md:flex-row justify-between items-center'} gap-4 sticky top-0 z-50`}>
        <div className="flex items-center justify-center gap-3 cursor-pointer" onClick={() => setCurrentView('Home')}>
          <div className="w-10 h-10 bg-blue-900 flex items-center justify-center text-white rounded-lg shadow-lg">
            <Layout size={20} />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-blue-900 leading-none">ACADEMY CLASSIC</h1>
            <p className="text-[8px] uppercase tracking-widest font-bold text-slate-400 mt-1">Established 1954</p>
          </div>
        </div>
        <nav className={`flex flex-wrap justify-center gap-4 ${isMobile ? 'text-[8px]' : 'md:gap-10 text-[10px]'} font-black uppercase tracking-widest text-slate-500`}>
          {['Admission', 'Academics', 'Faculty', 'Campus Life'].map(nav => (
            <span 
              key={nav} 
              className={`cursor-pointer transition-colors ${currentView === nav ? 'text-blue-700' : 'hover:text-blue-900'}`}
              onClick={() => setCurrentView(nav)}
            >
              {nav}
            </span>
          ))}
        </nav>
        <button onClick={() => setCurrentView('Admission')} className={`px-6 py-2 bg-blue-900 text-white font-black uppercase tracking-widest rounded shadow-xl hover:bg-blue-800 transition-all ${isMobile ? 'text-[8px] w-full' : 'text-[10px]'}`}>Apply Now</button>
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
