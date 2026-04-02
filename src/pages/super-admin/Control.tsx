import React from 'react';
import { 
  BarChart, 
  Settings, 
  Lock, 
  Terminal, 
  Globe, 
  Database, 
  Mail, 
  Layout, 
  Activity,
  BarChart3,
  BarChart2,
  PieChart,
  ArrowRight,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Zap
} from 'lucide-react';

import AcademyClassicPreview from '../../components/previews/AcademyClassicPreview';
import ModernTechHubPreview from '../../components/previews/ModernTechHubPreview';

export const Reports: React.FC = () => {
  const chartCards = [
    { title: 'Global Revenue Distribution', category: 'Financial', icon: <BarChart3 className="text-blue-500" /> },
    { title: 'School Onboarding Trends', category: 'Growth', icon: <BarChart2 className="text-purple-500" /> },
    { title: 'Feature Usage Analytics', category: 'Product', icon: <PieChart className="text-green-500" /> },
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in p-6 bg-bg-card border border-border rounded-xl border-l-4 border-l-accent overflow-hidden shadow-sm">
       <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-text-main flex items-center gap-2">
             <BarChart className="text-accent" /> Intelligence Reports
          </h2>
          <button className="px-4 py-2 bg-accent text-white text-xs font-bold hover:opacity-90 rounded-lg flex items-center gap-2">
             Export Data Cluster <Activity size={14} />
          </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chartCards.map((c, i) => (
             <div key={i} className="bg-bg-sidebar border border-border p-6 rounded-xl hover:border-accent transition-all flex flex-col min-h-[260px]">
                <div className="flex items-center gap-3 mb-6">
                   <div className="p-3 bg-bg-hover rounded-lg">
                      {c.icon}
                   </div>
                   <h3 className="font-bold text-text-main text-lg">{c.title}</h3>
                </div>
                <div className="flex-1 flex items-center justify-center relative opacity-20">
                   <BarChart size={80} strokeWidth={1} />
                </div>
                <div className="pt-6 border-t border-border flex items-center justify-between">
                   <p className="text-[11px] text-text-muted font-medium italic">Updated 2 minutes ago</p>
                   <button className="text-accent text-[11px] font-bold uppercase tracking-widest hover:underline">Detail View</button>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export const PlatformSettings: React.FC = () => {
    const settings = [
       { title: 'Core Configuration', icon: <Terminal className="text-accent" />, desc: 'System variables, API keys, and server nodes.' },
       { title: 'Security & Auth', icon: <Lock className="text-orange-500" />, desc: 'MFA, SSO protocols, and threat encryption.' },
       { title: 'Global Domains', icon: <Globe className="text-blue-500" />, desc: 'SSL certs, root domain entries, and DNS.' },
       { title: 'Database Pool', icon: <Database className="text-purple-500" />, desc: 'Sharding clusters, backups, and redundancy.' },
       { title: 'Email Service', icon: <Mail className="text-green-500" />, desc: 'SMTP relay, templates, and delivery logs.' },
       { title: 'App Interface', icon: <Layout className="text-pink-500" />, desc: 'Global branding, dark mode defaults, and assets.' },
    ];

    return (
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-fade-in py-4">
         <div className="xl:col-span-2 space-y-6">
            <h1 className="text-2xl font-bold text-text-main tracking-tight flex items-center gap-2">
               <Settings className="text-accent" /> Platform Architecture
            </h1>
            <p className="text-text-muted text-sm max-w-2xl font-medium leading-relaxed mb-8">
               Modify the fundamental primitives of the SaaS infrastructure. Changes here are propagated across all institute instances in real-time.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {settings.map((s, i) => (
                 <div key={i} className="bg-bg-card border border-border p-6 rounded-xl flex items-start gap-4 transition-all hover:bg-bg-hover hover:border-accent/40 cursor-pointer group">
                    <div className="p-3 bg-bg-hover rounded-lg group-hover:scale-105 transition-transform">
                       {s.icon}
                    </div>
                    <div>
                       <h3 className="font-bold text-text-main text-md group-hover:text-accent transition-colors">{s.title}</h3>
                       <p className="text-[12px] text-text-muted mt-1 leading-relaxed">{s.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="space-y-6">
            <div className="bg-bg-card border border-border p-8 rounded-xl relative flex flex-col justify-between min-h-[300px]">
               <div>
                  <h3 className="text-xl font-bold text-text-main mb-2 tracking-tight">Security Center</h3>
                  <p className="text-xs text-text-muted italic">Managing access keys across 3 clusters.</p>
               </div>

               <div className="space-y-4 pt-8">
                  <button className="w-full flex items-center justify-between p-4 bg-bg-sidebar border border-border rounded-lg group hover:border-accent transition-all">
                     <span className="text-xs font-bold text-text-muted group-hover:text-text-main uppercase tracking-widest">Rotate All Keys</span>
                     <ArrowRight size={16} className="text-text-muted group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-bg-sidebar border border-border rounded-lg group hover:border-danger/40 transition-all">
                     <span className="text-xs font-bold text-text-muted group-hover:text-danger uppercase tracking-widest">Purge Cache Pool</span>
                     <ArrowRight size={16} className="text-text-muted" />
                  </button>
               </div>
            </div>
         </div>
      </div>
    );
};

export const WebsiteTemplates: React.FC = () => {
  const templates = [
    { id: 1, name: 'Academy Classic', type: 'Education', status: 'Active', theme: 'Blue/White', lastUpdated: 'Mar 15, 2024' },
    { id: 2, name: 'Modern Tech Hub', type: 'High School', status: 'Active', theme: 'Dark Gradient', lastUpdated: 'Mar 20, 2024' },
    { id: 3, name: 'Elementary Bliss', type: 'Primary', status: 'Draft', theme: 'Vibrant Green', lastUpdated: 'Mar 10, 2024' },
  ];

  const [configuringTemplate, setConfiguringTemplate] = React.useState<any>(null);
  const [previewingTemplate, setPreviewingTemplate] = React.useState<any>(null);
  const [previewWidth, setPreviewWidth] = React.useState('100%');
  const [previewDevice, setPreviewDevice] = React.useState('desktop');
  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadPercent, setUploadPercent] = React.useState(0);
  const [uploadStatus, setUploadStatus] = React.useState('');

  const devices = [
    { id: 'desktop', icon: <Monitor size={16} />, width: '100%', label: 'Desktop' },
    { id: 'laptop', icon: <Laptop size={16} />, width: '1024px', label: 'Laptop' },
    { id: 'tablet', icon: <Tablet size={16} />, width: '768px', label: 'Tablet' },
    { id: 'mobile', icon: <Smartphone size={16} />, width: '375px', label: 'Mobile' },
  ];

  const handleUpload = () => {
    setIsUploading(true);
    setUploadPercent(0);
    setUploadStatus('Initializing Stack Upload...');
    
    const steps = [
      { p: 15, s: 'Checking Bundle Integrity...' },
      { p: 40, s: 'Optimizing Asset Components...' },
      { p: 65, s: 'Validating Mock API Endpoints...' },
      { p: 85, s: 'Generating Static Preview Clusters...' },
      { p: 100, s: 'Template Successfully Registered!' },
    ];

    steps.forEach((step, i) => {
      setTimeout(() => {
        setUploadPercent(step.p);
        setUploadStatus(step.s);
        if (step.p === 100) {
           setTimeout(() => setIsUploading(false), 1500);
        }
      }, (i + 1) * 1200);
    });
  };

  return (
    <div className="py-4 space-y-6 animate-fade-in relative text-text-main">
      <div className="flex justify-between items-center bg-bg-card p-6 rounded-xl border border-border border-l-4 border-l-accent shadow-sm">
         <div>
            <h2 className="text-xl font-bold flex items-center gap-2 font-black tracking-tight"><Layout className="text-accent" /> Website Templates</h2>
            <p className="text-xs text-text-muted font-bold uppercase tracking-widest mt-1 opacity-60">Global Portal Inventory Management</p>
         </div>
         <button 
           onClick={handleUpload}
           className="px-6 py-3 bg-accent text-white text-[11px] font-black uppercase tracking-[2px] rounded-xl hover:shadow-xl hover:shadow-accent/20 transition-all flex items-center gap-2 group"
         >
            <Terminal size={14} className="group-hover:rotate-12 transition-transform" /> {isUploading ? 'Processing...' : 'Upload New Stack'}
         </button>
      </div>

      {isUploading && (
        <div className="bg-bg-card border border-border p-8 rounded-2xl animate-pulse-slow space-y-6 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 h-1 bg-accent transition-all duration-500 ease-out" style={{ width: `${uploadPercent}%` }} />
           <div className="flex justify-between items-center">
              <div>
                 <h3 className="text-lg font-bold flex items-center gap-3">
                    <Activity className="text-accent animate-spin" /> {uploadStatus}
                 </h3>
                 <p className="text-[10px] font-bold text-text-muted uppercase tracking-[3px] mt-1 italic">API Mock Request: /v1/templates/upload_async</p>
              </div>
              <span className="text-2xl font-black text-accent">{uploadPercent}%</span>
           </div>
           
           <div className="h-2 bg-bg-sidebar rounded-full overflow-hidden border border-border">
              <div 
                className="h-full bg-gradient-to-r from-accent to-accent/60 transition-all duration-700 shadow-[0_0_15px_var(--color-accent)]" 
                style={{ width: `${uploadPercent}%` }} 
              />
           </div>

           <div className="grid grid-cols-5 gap-2 pt-2">
              {[20, 40, 60, 80, 100].map(p => (
                 <div key={p} className={`h-1 rounded-full transition-colors ${uploadPercent >= p ? 'bg-accent' : 'bg-bg-sidebar'}`} />
              ))}
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(template => (
          <div key={template.id} className="bg-bg-card border border-border rounded-xl overflow-hidden group hover:border-accent transition-all animate-element">
             <div className="h-40 bg-bg-sidebar flex items-center justify-center relative">
                <Layout size={40} className="text-accent opacity-20" />
                <div className="absolute inset-0 bg-accent/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                     onClick={() => setPreviewingTemplate(template)}
                     className="px-4 py-2 bg-white text-accent font-bold text-[10px] uppercase rounded shadow-lg hover:scale-105 transition-transform"
                   >
                     Preview Live
                   </button>
                </div>
             </div>
             <div className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                   <h3 className="font-bold text-md">{template.name}</h3>
                   <span className="text-[9px] font-black uppercase text-success border border-success/30 px-1.5 rounded">{template.status}</span>
                </div>
                <p className="text-[10px] font-bold text-text-muted uppercase">{template.type} • {template.theme}</p>
                <button 
                  onClick={() => setConfiguringTemplate(template)}
                  className="w-full py-2 bg-bg-sidebar border border-border text-[10px] font-bold uppercase rounded hover:bg-accent hover:text-white transition-all shadow-sm"
                >
                  Configure
                </button>
             </div>
          </div>
        ))}
      </div>

      {/* Mock Live Preview Modal */}
      {previewingTemplate && (
        <div className="fixed inset-0 z-[6000] flex items-center justify-center p-0">
           <div 
             className="absolute inset-0 bg-black/95 animate-fade-in" 
             onClick={() => setPreviewingTemplate(null)} 
           />
           <div className="bg-bg-sidebar w-screen h-screen shadow-2xl relative z-10 overflow-hidden flex flex-col animate-scale-up border-none">
              {/* Pro Top Toolbar */}
              <div className="h-16 bg-bg-card border-b border-border px-6 flex items-center justify-between shrink-0 z-[7000]">
                 <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setPreviewingTemplate(null)} 
                      className="group flex items-center gap-3 px-4 py-2 bg-bg-sidebar border border-border rounded-xl text-[10px] font-black uppercase tracking-[3px] text-text-muted hover:text-white hover:border-white/20 transition-all shadow-sm"
                    >
                       <ArrowRight size={16} className="rotate-180 group-hover:-translate-x-1 transition-transform" /> Back to Master
                    </button>
                    <div className="h-6 w-[1px] bg-border mx-2" />
                    <div className="hidden lg:flex flex-col">
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">{previewingTemplate.name}</span>
                       <span className="text-[8px] font-black text-accent uppercase tracking-widest leading-none">Live Simulation</span>
                    </div>
                 </div>

                 {/* Centered URL Bar */}
                 <div className="hidden md:flex flex-1 max-w-xl mx-12">
                    <div className="w-full bg-bg-sidebar border border-border rounded-xl py-2 px-5 text-[10px] text-text-muted font-mono flex items-center gap-3 shadow-inner">
                       <Globe size={12} className="opacity-50" />
                       <span className="opacity-70 tracking-tight">https://{previewingTemplate.name.toLowerCase().replace(' ', '-')}.edu-portals.com/v4/preview</span>
                    </div>
                 </div>

                 {/* Device Selection Dropdown */}
                 <div className="relative group">
                    <button className="flex items-center gap-3 px-5 py-2.5 bg-accent text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[0_10px_20px_rgba(var(--accent-rgb),0.2)] hover:scale-[1.02] transition-all">
                       {devices.find(d => d.id === previewDevice)?.icon}
                       <span>View: {previewDevice}</span>
                       <ArrowRight size={14} className="rotate-90 opacity-60" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute top-full right-0 mt-3 w-56 bg-bg-card border border-border rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 p-2 z-[8000] backdrop-blur-xl">
                       <div className="p-3 border-b border-white/5 mb-2">
                          <h4 className="text-[9px] font-black text-text-muted uppercase tracking-[3px]">Select Viewport</h4>
                       </div>
                       {devices.map(device => (
                          <button 
                            key={device.id}
                            onClick={() => {
                               setPreviewWidth(device.width);
                               setPreviewDevice(device.id);
                            }}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${previewDevice === device.id ? 'bg-bg-sidebar text-accent shadow-inner' : 'text-text-muted hover:bg-bg-sidebar hover:text-white'}`}
                          >
                             <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${previewDevice === device.id ? 'bg-accent/10 text-accent' : 'bg-bg-card text-text-muted'} transition-colors`}>
                                {device.icon}
                             </div>
                             <div className="text-left">
                                <div className="text-[10px] font-black uppercase tracking-widest">{device.label}</div>
                                <div className="text-[8px] font-medium opacity-40">{device.width === '100%' ? 'Full Browser' : device.width}</div>
                             </div>
                          </button>
                       ))}
                    </div>
                 </div>
              </div>              {/* Main Immersive Stage */}
              <div className={`flex-1 overflow-auto bg-bg-sidebar flex justify-center items-center transition-all duration-500 pb-20 ${previewDevice === 'desktop' ? 'p-0' : 'p-12 md:p-20'}`}>
                 
                 {/* HP DEVICE FRAME SYSTEM */}
                 {previewDevice === 'desktop' ? (
                    <div className="w-full h-full animate-fade-in shadow-2xl">
                       <AcademyClassicPreview device={previewDevice} />
                    </div>
                 ) : (
                    <div className="relative group transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]" style={{ width: previewWidth }}>
                                           {/* MacBook Pro Premium Bezel */}
                       <div className={`relative bg-[#020617] shadow-[0_100px_180px_rgba(0,0,0,0.9)] border-[#1e293b] ${previewDevice === 'mobile' ? 'rounded-[55px] border-[10px] w-[375px] h-[812px]' : previewDevice === 'tablet' ? 'rounded-[40px] border-[12px] w-[768px] h-[1024px]' : 'rounded-[32px] border-[8px] w-[1100px] h-[750px] border-b-[40px]'}`}>
                          
                          {/* Hardware Base Shadow/Lip (Laptop Only) */}
                          {previewDevice === 'laptop' && (
                             <div className="absolute -bottom-[40px] left-0 right-0 h-10 bg-gradient-to-b from-[#0f172a] to-black rounded-b-[32px] flex items-center justify-center">
                                <div className="w-1/4 h-[2px] bg-white/10 rounded-full" />
                             </div>
                          )}

                          {/* macOS Top System Menu Bar (Laptop Only) */}
                          {previewDevice === 'laptop' && (
                             <div className="bg-[#020617]/80 backdrop-blur-3xl px-12 py-1 flex items-center justify-between text-[8px] font-bold text-white/60 select-none z-[200]">
                                <div className="flex gap-4 items-center">
                                   <div className="w-3 h-3 bg-white/80 rounded-full flex items-center justify-center"><Globe size={8} /></div>
                                   <span>File</span>
                                   <span>Edit</span>
                                   <span>View</span>
                                   <span>Help</span>
                                </div>
                                <div className="flex gap-4 items-center">
                                   <Zap size={8} />
                                   <span>9:41 AM</span>
                                </div>
                             </div>
                          )}

                          {/* Top Status Bar (Mobile/Tablet) */}
                          {(previewDevice === 'mobile' || previewDevice === 'tablet') && (
                             <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-between pointer-events-none px-12 z-[100]">
                                {previewDevice === 'mobile' ? (
                                   <>
                                      <span className="text-[11px] font-black text-white/90 underline decoration-accent/40 underline-offset-4">9:41</span>
                                      <div className="flex gap-1.5 items-center">
                                         <div className="w-4 h-2 bg-white/40 rounded-full" />
                                         <div className="w-3 h-3 rounded-full bg-white/40" />
                                      </div>
                                   </>
                                ) : (
                                   <>
                                      <span className="text-[11px] font-black text-white/90">Thursday, April 4 • 4:08 PM</span>
                                      <div className="flex gap-4 items-center scale-75 opacity-60">
                                         <Globe size={14} />
                                         <div className="flex items-center gap-1">
                                            <div className="w-4 h-2.5 bg-white rounded-sm" />
                                            <div className="w-1 h-2 bg-white/50 rounded-full" />
                                         </div>
                                      </div>
                                   </>
                                )}
                             </div>
                          )}

                          {/* Browser Toolbar (Safari UI) */}
                          {(previewDevice === 'laptop' || previewDevice === 'tablet') && (
                             <div className={`bg-[#1e293b]/40 backdrop-blur-3xl border-b border-white/5 p-3 px-10 flex items-center justify-between gap-8 pointer-events-none z-[120] ${previewDevice === 'laptop' ? 'h-14' : ''}`}>
                                <div className="flex gap-5 opacity-40">
                                   <div className="flex gap-2 mr-4">
                                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                      <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                      <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                   </div>
                                   <ArrowRight size={16} className="rotate-180" />
                                   <ArrowRight size={16} />
                                </div>
                                <div className="flex-1 max-w-2xl bg-black/60 border border-white/10 rounded-xl py-2 px-6 text-[10px] text-white/50 font-mono flex items-center justify-center gap-3 shadow-2xl">
                                   <Globe size={12} className="opacity-40" />
                                   <span className="opacity-40 tracking-wider">https://</span> school-branding-lab.edu
                                </div>
                                <div className="flex gap-5 opacity-40">
                                   <Globe size={16} />
                                   <ArrowRight size={16} className="rotate-90" />
                                </div>
                             </div>
                          )}

                          {/* Screen Notch (Modern MacBook Camera) */}
                          {previewDevice === 'laptop' && (
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-[#020617] rounded-b-2xl z-[250] flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-white/10 rounded-full" />
                             </div>
                          )}

                          {/* Content Area (NO GAPS) */}
                          <div className={`absolute inset-x-0 bottom-0 bg-white overflow-hidden z-[50] ${previewDevice === 'mobile' ? 'top-10 rounded-b-[45px]' : previewDevice === 'tablet' ? 'top-[90px] rounded-b-[30px]' : previewDevice === 'laptop' ? 'top-[100px] rounded-b-[20px]' : 'inset-0'}`}>
                             <div className="w-full h-full overflow-y-auto no-scrollbar scroll-smooth">
                                {previewingTemplate.name === 'Academy Classic' && <AcademyClassicPreview device={previewDevice} />}
                                {previewingTemplate.name === 'Modern Tech Hub' && <ModernTechHubPreview device={previewDevice} />}
                                
                                {previewDevice === 'mobile' && <div className="h-20" />}
                             </div>
                          </div>

                          {/* Mobile Safari UI Overlay (Bottom) */}
                          {previewDevice === 'mobile' && (
                             <div className="absolute bottom-6 left-0 right-0 px-6 flex flex-col gap-3 pointer-events-none z-[120] animate-fade-in delay-500">
                                <div className="bg-[#1e293b]/70 backdrop-blur-3xl border border-white/10 rounded-2xl p-2 px-5 flex items-center justify-between text-white/60 shadow-2xl">
                                   <span className="text-[11px] font-black uppercase tracking-widest opacity-80">Aa</span>
                                   <div className="flex items-center gap-2 text-[10px] font-mono opacity-50">
                                      <Globe size={11} /> academy.edu
                                   </div>
                                   <ArrowRight size={14} className="opacity-80" />
                                </div>
                                <div className="flex justify-between px-10 opacity-30">
                                   <ArrowRight size={18} className="rotate-180" />
                                   <ArrowRight size={18} />
                                   <Globe size={18} />
                                   <div className="w-5 h-5 border-[1.5px] border-white rounded-md mt-0.5" />
                                </div>
                             </div>
                          )}
                       </div>
                    </div>
                 )}
              </div>
           </div>

           <style>{`
             .no-scrollbar::-webkit-scrollbar { display: none; }
             .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
           `}</style>
        </div>
      )}

      {/* Mock Configuration Modal */}
      {configuringTemplate && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4">
           <div 
             className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" 
             onClick={() => setConfiguringTemplate(null)} 
           />
           <div className="bg-bg-card border border-border rounded-2xl w-full max-w-xl shadow-2xl relative z-10 overflow-hidden animate-slide-up">
              <div className="p-6 border-b border-border flex justify-between items-center bg-bg-sidebar/30">
                 <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                       <Settings size={20} className="text-accent" /> Configuring: {configuringTemplate.name}
                    </h3>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-0.5">Template Customization Engine</p>
                 </div>
                 <button onClick={() => setConfiguringTemplate(null)} className="text-text-muted hover:text-text-main transition-colors">
                    <ArrowRight size={24} className="rotate-180" />
                 </button>
              </div>
              <div className="p-8 space-y-6">
                 <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Portal Name (Public)</label>
                    <input 
                       type="text" 
                       defaultValue={configuringTemplate.name} 
                       className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent transition-all"
                    />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Brand Primary Color</label>
                       <div className="flex gap-2">
                          <div className="w-10 h-10 rounded-lg border border-border bg-accent" />
                          <input type="text" defaultValue="#6366f1" className="flex-1 bg-bg-sidebar border border-border px-3 rounded-lg text-xs font-mono outline-none" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Font Pairing</label>
                       <select className="w-full bg-bg-sidebar border border-border px-3 py-2.5 rounded-lg text-xs outline-none focus:border-accent appearance-none capitalize">
                          <option>Inter / Roboto</option>
                          <option>Montserrat / Open Sans</option>
                          <option>Outfit / Plus Jakarta</option>
                       </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Sticky Navigation</label>
                       <div className="flex items-center gap-2 h-10 bg-bg-sidebar border border-border px-3 rounded-lg">
                          <div className="w-8 h-4 bg-accent rounded-full relative p-0.5">
                             <div className="w-3 h-3 bg-white rounded-full absolute right-0.5" />
                          </div>
                          <span className="text-[10px] font-bold uppercase text-text-main">Enabled</span>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Header Layout</label>
                       <div className="flex bg-bg-sidebar border border-border p-1 rounded-lg">
                          {['Standard', 'Centered'].map(mode => (
                             <button key={mode} className={`flex-1 py-1 px-2 rounded-md text-[9px] font-bold uppercase ${mode === 'Standard' ? 'bg-accent text-white shadow-sm' : 'text-text-muted hover:text-text-main'}`}>
                                {mode}
                             </button>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Footer Copyright Text</label>
                    <input 
                       type="text" 
                       placeholder="© 2024 Your School Name. All rights reserved." 
                       className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent"
                    />
                 </div>

                 <div className="space-y-2">
                    <div className="flex justify-between items-center">
                       <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Custom CSS Overrides</label>
                       <span className="text-[9px] font-bold text-accent uppercase tracking-tighter cursor-pointer">View Docs</span>
                    </div>
                    <textarea 
                       className="w-full h-24 bg-bg-sidebar border border-border p-4 rounded-xl text-xs font-mono outline-none focus:border-accent resize-none transition-all"
                       placeholder=".card { border-radius: 20px; }"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Social Links API (Developer Only)</label>
                    <div className="h-20 bg-bg-sidebar border border-border p-3 rounded-xl flex items-center justify-center text-[10px] font-mono text-text-muted italic opacity-60">
                       {'[{"platform": "facebook", "url": "/school.edu"}]'}
                    </div>
                 </div>
              </div>
              <div className="p-6 bg-bg-sidebar/30 border-t border-border flex gap-3">
                 <button 
                    onClick={() => setConfiguringTemplate(null)}
                    className="flex-1 py-3 bg-accent text-white text-[11px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-accent/20 hover:opacity-90"
                 >
                    Apply & Deploy Changes
                 </button>
                 <button 
                    onClick={() => setConfiguringTemplate(null)}
                    className="px-6 py-3 border border-border text-[11px] font-bold uppercase tracking-widest text-text-muted rounded-xl hover:bg-bg-hover"
                 >
                    Cancel
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export const MobileConfig: React.FC = () => {
  const [primaryColor, setPrimaryColor] = React.useState('#6366f1');

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-fade-in py-4">
      <div className="xl:col-span-8 space-y-6">
         <div className="bg-bg-card border border-border rounded-xl p-6 border-l-4 border-l-accent">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><Activity className="text-accent" /> Mobile App Master Configuration</h2>
            <p className="text-sm text-text-muted leading-relaxed">Override branding and core features for all distributed school mobile instances.</p>
         </div>

         <div className="bg-bg-card border border-border rounded-xl p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Global Primary Color</label>
                  <div className="flex gap-3">
                     <div className="w-14 h-12 rounded-xl shadow-inner border border-border" style={{ backgroundColor: primaryColor }} />
                     <input 
                        type="text" 
                        value={primaryColor} 
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="flex-1 bg-bg-sidebar border border-border px-4 rounded-xl text-xs font-mono outline-none focus:border-accent" 
                     />
                  </div>
               </div>
               <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Master App Logo</label>
                  <div className="h-12 w-full border border-dashed border-border rounded-xl flex items-center justify-center text-[10px] font-bold text-text-muted cursor-pointer hover:border-accent transition-all">
                     CLICK TO UPLOAD ASSET
                  </div>
               </div>
            </div>

            <div className="pt-8 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">iOS Bundle Identifier</label>
                  <input type="text" defaultValue="com.platform.ios" className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent" />
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase text-text-muted tracking-widest">Android Package Name</label>
                  <input type="text" defaultValue="com.platform.android" className="w-full bg-bg-sidebar border border-border px-4 py-3 rounded-xl text-sm outline-none focus:border-accent" />
               </div>
            </div>
         </div>
      </div>

      <div className="xl:col-span-4 flex flex-col items-center">
         <div className="bg-bg-card border-8 border-text-main rounded-[3rem] p-3 w-72 h-[540px] shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-text-main rounded-b-xl z-20" />
            <div className="flex-1 rounded-[2.5rem] bg-white overflow-hidden flex flex-col">
               <div className="h-32 p-6 flex flex-col justify-end text-white" style={{ backgroundColor: primaryColor }}>
                  <h4 className="font-bold text-sm">School Login</h4>
               </div>
               <div className="p-4 space-y-4 flex-1 flex flex-col justify-center">
                  <div className="h-8 bg-gray-100 rounded-lg" />
                  <div className="h-8 bg-gray-100 rounded-lg" />
                  <div className="h-10 rounded-lg mt-4" style={{ backgroundColor: primaryColor }} />
               </div>
            </div>
         </div>
         <p className="mt-4 text-[10px] font-black uppercase text-text-muted tracking-[0.2em]">Live Master Preview</p>
      </div>
    </div>
  );
};
