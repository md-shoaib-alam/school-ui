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
  ArrowRight
} from 'lucide-react';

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
}
