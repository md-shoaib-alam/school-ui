import React from 'react';
import PageHeader from '../../components/PageHeader';

export default function MobileConfigPage() {
  const [activeTab, setActiveTab] = React.useState('branding');
  const [primaryColor, setPrimaryColor] = React.useState('#6366f1');
  const [secondaryColor, setSecondaryColor] = React.useState('#10b981');

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="App & Web Config"
        subtitle="Configure global mobile application settings and branding for all school portals."
        action={{ label: 'Save Global Config', icon: 'ph-floppy-disk' }}
      />

      <div className="flex gap-1 bg-bg-card border border-border p-1 rounded-xl w-fit">
        {['branding', 'features', 'build version'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`text-[10px] font-black uppercase tracking-widest px-6 py-2 transition-all rounded-lg ${activeTab === tab ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'text-text-muted hover:text-text-main hover:bg-bg-sidebar'}`}
           >
             {tab}
           </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 space-y-6">
           {activeTab === 'branding' && (
              <div className="bg-bg-card border border-border rounded-2xl p-8 space-y-8 animate-element">
                 <h3 className="text-xs font-black uppercase tracking-widest border-b border-border pb-4 text-text-muted">Global Branding Identity</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <div className="w-full h-32 border-2 border-dashed border-border rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer hover:border-accent">
                          <i className="ph-image text-3xl text-text-muted opacity-30" />
                          <div className="absolute inset-0 bg-accent/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                             <span className="text-white text-[10px] font-black uppercase tracking-widest">Update Logo</span>
                          </div>
                       </div>
                       <p className="text-[10px] font-bold text-text-muted uppercase text-center tracking-widest">Master Platform Logo (PNG/SVG)</p>
                    </div>
                    <div className="space-y-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-text-muted">Primary Brand Color</label>
                          <div className="flex gap-2">
                             <div className="w-12 h-10 rounded-lg border border-border" style={{ backgroundColor: primaryColor }} />
                             <input 
                               type="text" 
                               value={primaryColor} 
                               onChange={(e) => setPrimaryColor(e.target.value)}
                               className="flex-1 bg-bg-sidebar border border-border px-4 rounded-lg text-xs font-mono outline-none focus:border-accent" 
                             />
                          </div>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-text-muted">Secondary Accent</label>
                          <div className="flex gap-2">
                             <div className="w-12 h-10 rounded-lg border border-border" style={{ backgroundColor: secondaryColor }} />
                             <input 
                               type="text" 
                               value={secondaryColor} 
                               onChange={(e) => setSecondaryColor(e.target.value)}
                               className="flex-1 bg-bg-sidebar border border-border px-4 rounded-lg text-xs font-mono outline-none focus:border-accent" 
                             />
                          </div>
                       </div>
                    </div>
                 </div>
                 
                 <div className="pt-8 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-text-muted">iOS Bundle ID</label>
                       <input type="text" defaultValue="com.school.platform.ios" className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-text-muted">Android Package Name</label>
                       <input type="text" defaultValue="com.school.platform.android" className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent" />
                    </div>
                 </div>
              </div>
           )}

           {activeTab === 'features' && (
              <div className="bg-bg-card border border-border rounded-2xl p-8 space-y-4 animate-element">
                 <h3 className="text-xs font-black uppercase tracking-widest border-b border-border pb-4 text-text-muted mb-4">Master Module Controls</h3>
                 {[
                   { label: 'Push Notifications', desc: 'Enable master push system for all apps' },
                   { label: 'Biometric Lock', desc: 'Force biometric authentication for schools' },
                   { label: 'In-App Payment Gateway', desc: 'Allow fee collection via mobile app' },
                   { label: 'Offline Mode', desc: 'Enable caching of student records' },
                 ].map((feature, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-bg-sidebar/30 rounded-xl border border-border hover:border-accent transition-all">
                      <div>
                         <h4 className="text-sm font-bold">{feature.label}</h4>
                         <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{feature.desc}</p>
                      </div>
                      <div className="w-12 h-6 bg-accent rounded-full relative p-1 cursor-pointer">
                         <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow shadow-accent" />
                      </div>
                   </div>
                 ))}
              </div>
           )}
        </div>

        <div className="xl:col-span-4 space-y-6">
           <div className="bg-bg-card border border-border rounded-[3rem] p-4 h-[600px] w-full max-w-[300px] mx-auto shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-text-main rounded-b-2xl z-10" />
              <div className="flex-1 rounded-[2.5rem] bg-white overflow-hidden flex flex-col relative">
                  <div className="h-40 p-6 flex flex-col justify-end text-white" style={{ backgroundColor: primaryColor }}>
                     <div className="w-12 h-12 bg-white/20 rounded-xl mb-3" />
                     <h4 className="text-lg font-bold">School Portal</h4>
                     <p className="text-[8px] opacity-80 uppercase tracking-widest">Academic Year 2024-25</p>
                  </div>
                  <div className="p-4 space-y-4">
                     <div className="grid grid-cols-2 gap-3">
                        {[1,2,3,4].map(i => (
                           <div key={i} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: `${primaryColor}20` }} />
                           </div>
                        ))}
                     </div>
                     <div className="h-20 bg-gray-50 rounded-xl border-t-4" style={{ borderTopColor: secondaryColor }} />
                  </div>
                  <div className="mt-auto h-16 bg-gray-100 flex items-center justify-around px-4">
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: primaryColor }} />
                      <div className="w-8 h-8 rounded-full bg-gray-300" />
                      <div className="w-8 h-8 rounded-full bg-gray-300" />
                  </div>
              </div>
              <p className="text-[8px] font-black uppercase text-center mt-4 tracking-widest text-text-muted">Live App Preview</p>
           </div>
        </div>
      </div>
    </div>
  );
}
