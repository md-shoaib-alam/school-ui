import React from 'react';
import { 
  MessageSquare, 
  Search, 
  MoreVertical,
  History
} from 'lucide-react';

export const SupportTickets: React.FC = () => {
  const tickets = [
    { school: 'Heritage Academy', title: 'SSO Integration Issue', status: 'In Progress', priority: 'High', date: '2h ago', avatar: 'https://i.pravatar.cc/150?u=h' },
    { school: 'St. Mary\'s Secondary', title: 'Invoicing Error on Plan Pro', status: 'Open', priority: 'Medium', date: '5h ago', avatar: 'https://i.pravatar.cc/150?u=s' },
    { school: 'Dubai Global School', title: 'Data Migration Request', status: 'Resolved', priority: 'Low', date: '1d ago', avatar: 'https://i.pravatar.cc/150?u=d' },
    { school: 'Oakwood Int', title: 'API Connection Timeout', status: 'Open', priority: 'Urgent', date: '15m ago', avatar: 'https://i.pravatar.cc/150?u=o' },
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in p-6 bg-bg-card border border-border rounded-xl border-r-4 border-r-accent overflow-hidden shadow-sm">
       <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-text-main flex items-center gap-2">
             <MessageSquare className="text-accent" /> Support Hub
          </h2>
          <div className="flex bg-bg-sidebar border border-border rounded-lg px-4 py-2 gap-3 min-w-[300px]">
             <Search size={18} className="text-text-muted" />
             <input type="text" placeholder="Search tickets..." className="bg-transparent border-none text-sm text-text-main outline-none w-full" />
          </div>
       </div>

       <div className="space-y-4">
          {tickets.map((t, i) => (
             <div key={i} className="bg-bg-sidebar border border-border p-5 rounded-xl flex items-center justify-between hover:border-accent group transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                   <img src={t.avatar} alt="" className="w-10 h-10 rounded-lg group-hover:scale-105 transition-transform" />
                   <div>
                      <div className="flex items-center gap-2 mb-1">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t.school}</span>
                         <span className="text-[10px] font-medium text-accent italic">{t.date}</span>
                      </div>
                      <h4 className="font-bold text-text-main text-md group-hover:text-accent transition-colors">{t.title}</h4>
                   </div>
                </div>

                <div className="flex items-center gap-8 relative z-10">
                   <div className="hidden md:flex flex-col items-end">
                      <span className="text-[11px] font-bold ${
                        t.priority === 'Urgent' ? 'text-danger' : 
                        t.priority === 'High' ? 'text-orange-500' :
                        'text-success'
                      }">{t.priority}</span>
                   </div>
                   <div className="flex items-center gap-6">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-md border tracking-widest uppercase ${
                        t.status === 'Resolved' ? 'bg-success/5 border-success/20 text-success' : 
                        t.status === 'In Progress' ? 'bg-blue-500/5 border-blue-500/20 text-blue-500' :
                        'bg-orange-500/5 border-orange-500/20 text-orange-500'
                      }`}>
                         {t.status}
                      </span>
                      <MoreVertical size={18} className="text-text-muted hover:text-text-main" />
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export const ContactRequests: React.FC = () => {
    return (
      <div className="flex flex-col gap-8 animate-fade-in py-4">
         <div className="bg-bg-card border border-border p-10 rounded-xl relative overflow-hidden group min-h-[220px] flex flex-col justify-center shadow-sm">
            <div className="relative z-10">
               <h2 className="text-3xl font-bold text-text-main tracking-tight mb-3 pr-24">Expanding Global Network.</h2>
               <p className="text-md text-text-muted font-medium mb-8 max-w-xl leading-relaxed italic">Managing 18 pending partnership requests from elite institutions.</p>
               <button className="px-8 py-3 bg-accent text-white rounded-lg text-sm font-bold hover:opacity-90 transition-all uppercase tracking-widest">Process Queue</button>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {[
              { name: 'Dr. Robert Fox', org: 'Stanford Prep', origin: 'USA', subject: 'Integration Inq.' },
              { name: 'Emma Wilson', org: 'Bright Seeds', origin: 'UK', subject: 'Pricing Request' },
              { name: 'Chen Wei', org: 'Shanghai Model', origin: 'CN', subject: 'Strategic Partner' },
            ].map((lead, i) => (
              <div key={i} className="bg-bg-card border border-border p-6 rounded-xl group hover:border-accent/40 transition-all flex flex-col justify-between min-h-[180px]">
                 <div>
                    <div className="text-[10px] font-bold text-accent uppercase tracking-widest mb-4 italic">{lead.subject}</div>
                    <h4 className="text-xl font-bold text-text-main leading-tight pr-6">{lead.name}</h4>
                    <p className="text-xs text-text-muted mt-2 font-bold uppercase tracking-widest">{lead.org} • {lead.origin}</p>
                 </div>
                 <div className="pt-6 border-t border-border flex items-center justify-between text-text-muted hover:text-text-main transition-colors font-bold text-[11px] uppercase tracking-widest">
                    <span>Unread Log</span>
                    <History size={14} />
                 </div>
              </div>
            ))}
         </div>
      </div>
    );
}
