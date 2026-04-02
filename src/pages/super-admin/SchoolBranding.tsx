import React from 'react';
import PageHeader from '../../components/PageHeader';
import { Palette, Globe, Search, ArrowRight, CheckCircle } from 'lucide-react';

export default function SASchoolBranding() {
  const schools = [
    { id: 1, name: 'Heritage International', template: 'Academy Classic', primary: '#1e3a8a', status: 'Published', lastUpdate: '2h ago' },
    { id: 2, name: 'Silicon Valley High', template: 'Modern Tech Hub', primary: '#06b6d4', status: 'Published', lastUpdate: '1d ago' },
    { id: 3, name: 'St. Mary\'s Secondary', template: 'Academy Classic', primary: '#dc2626', status: 'Draft', lastUpdate: '3d ago' },
    { id: 4, name: 'Global Tech Academy', template: 'Modern Tech Hub', primary: '#8b5cf6', status: 'Published', lastUpdate: '5h ago' },
  ];

  return (
    <div className="py-4 space-y-6 animate-fade-in text-text-main">
      <PageHeader 
        title="School Branding Master"
        subtitle="Configure and manage the visual identity of every institution on the platform."
      />

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border bg-bg-sidebar/30 flex justify-between items-center">
            <div className="relative w-full max-w-sm">
               <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
               <input 
                  type="text" 
                  placeholder="Search schools by name..."
                  className="w-full bg-bg-sidebar border border-border rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-accent"
               />
            </div>
            <div className="flex gap-4">
               <button className="px-5 py-2.5 bg-bg-sidebar border border-border rounded-xl text-[11px] font-black uppercase tracking-widest hover:border-accent transition-all">Bulk Template Change</button>
            </div>
        </div>

        <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                 <tr className="border-b border-border bg-bg-sidebar/10 text-[10px] font-black text-text-muted uppercase tracking-[2px]">
                    <th className="px-8 py-4">Institution Name</th>
                    <th className="px-6 py-4">Active Template</th>
                    <th className="px-6 py-4">Primary Brand Color</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Last Sync</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-border">
                 {schools.map(school => (
                    <tr key={school.id} className="group hover:bg-bg-sidebar/20 transition-colors">
                       <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                             <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent font-black text-xs uppercase shadow-inner">{school.name.charAt(0)}</div>
                             <span className="text-sm font-bold tracking-tight">{school.name}</span>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                             <Globe size={14} className="text-accent opacity-60" />
                             <span className="text-xs font-bold text-text-muted">{school.template}</span>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-lg w-fit px-2 py-1 pr-4">
                             <div className="w-4 h-4 rounded-full" style={{ backgroundColor: school.primary }} />
                             <span className="text-[10px] font-mono text-text-muted">{school.primary}</span>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <div className={`text-[10px] font-black uppercase inline-flex items-center gap-1.5 ${school.status === 'Published' ? 'text-success' : 'text-warning opacity-70'}`}>
                             {school.status === 'Published' && <CheckCircle size={12} />}
                             {school.status}
                          </div>
                       </td>
                       <td className="px-6 py-5 text-xs text-text-muted font-medium">{school.lastUpdate}</td>
                       <td className="px-6 py-5 text-right">
                          <button className="px-4 py-2 bg-text-main text-white text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2 ml-auto shadow-lg hover:shadow-accent/10 transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 duration-300">
                             Manage Brand <ArrowRight size={12} />
                          </button>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
}
