import React from 'react';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Briefcase, 
  ShieldCheck, 
  MoreVertical
} from 'lucide-react';

export const AllAdmins: React.FC = () => {
    const admins = [
      { name: 'Sarah Ahmed', email: 'sarah@heritage.com', school: 'Heritage Academy', role: 'Main Admin', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=sarah' },
      { name: 'David Smith', email: 'd.smith@stmarys.org', school: 'St. Mary\'s Secondary', role: 'Support Admin', status: 'Offline', avatar: 'https://i.pravatar.cc/150?u=david' },
      { name: 'Amira Khan', email: 'amira@dubaischools.ae', school: 'Dubai Global School', role: 'Main Admin', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=amira' },
      { name: 'Michael Chen', email: 'm.chen@oakwood.edu', school: 'Oakwood International', role: 'Main Admin', status: 'Suspended', avatar: 'https://i.pravatar.cc/150?u=michael' },
    ];
  
    return (
      <div className="bg-bg-card border border-border p-6 rounded-xl space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-bold text-text-main flex items-center gap-2">
              <ShieldCheck className="text-accent" /> Institutional Admins
           </h2>
           <button className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all">
              <UserPlus size={18} /> Add New Admin
           </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 text-xs font-bold text-text-muted uppercase tracking-widest px-1">Admin Info</th>
                <th className="py-4 text-xs font-bold text-text-muted uppercase tracking-widest px-1">Institution</th>
                <th className="py-4 text-xs font-bold text-text-muted uppercase tracking-widest px-1">Role</th>
                <th className="py-4 text-xs font-bold text-text-muted uppercase tracking-widest px-1">Status</th>
                <th className="py-4 text-right px-1"></th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin, i) => (
                <tr key={i} className="border-b border-border hover:bg-bg-hover group transition-all">
                  <td className="py-5 px-1">
                    <div className="flex items-center gap-3">
                      <img src={admin.avatar} alt="" className="w-10 h-10 rounded-lg border border-border" />
                      <div>
                        <div className="text-sm font-bold text-text-main">{admin.name}</div>
                        <div className="text-[11px] text-text-muted flex items-center gap-1"><Mail size={10} /> {admin.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-1 text-sm font-medium text-text-main">{admin.school}</td>
                  <td className="py-5 px-1">
                     <span className="text-xs font-bold text-text-muted flex items-center gap-1.5"><Briefcase size={14} className="text-accent-muted" /> {admin.role}</span>
                  </td>
                  <td className="py-5 px-1">
                    <div className="flex items-center gap-2">
                       <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${admin.status === 'Active' ? 'bg-success/10 text-success' : 'bg-text-muted/10 text-text-muted'}`}>{admin.status}</span>
                    </div>
                  </td>
                  <td className="py-5 text-right px-1">
                    <button className="p-2 rounded-lg text-text-muted hover:text-text-main transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
};

export const AllTeachers: React.FC = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <div>
              <h2 className="text-xl font-bold text-text-main">Faculty Management</h2>
              <p className="text-sm text-text-muted">Direct oversight of across-platform teaching staff.</p>
           </div>
           <div className="bg-bg-card border border-border px-4 py-2 rounded-lg text-sm font-bold text-text-muted flex items-center gap-2">
              Filter: <span className="text-text-main">All Teachers</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
           {Array.from({ length: 8 }).map((_, i) => (
             <div key={i} className="bg-bg-card border border-border rounded-xl p-5 hover:border-accent group transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                   <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="" className="w-14 h-14 rounded-xl border border-border object-cover group-hover:scale-105 transition-transform" />
                   <div className="text-[10px] bg-bg-hover text-text-muted font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">ID-712</div>
                </div>
                <h3 className="font-bold text-text-main text-md">Faculty Member #{i+1}</h3>
                <p className="text-xs text-text-muted mt-0.5 font-medium">Global Academy Member</p>
             </div>
           ))}
        </div>
      </div>
    );
};

export const AllStudents: React.FC = () => {
    return (
      <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-bg-card border border-border p-6 rounded-xl">
               <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Total Enrollments</div>
               <div className="text-2xl font-bold text-text-main">486,210</div>
               <p className="text-[11px] text-success mt-2 font-bold">+12,502 New this month</p>
            </div>
            <div className="bg-bg-card border border-border p-6 rounded-xl">
               <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Active Profiles</div>
               <div className="text-2xl font-bold text-text-main">452,109</div>
            </div>
            <div className="bg-bg-card border border-border p-6 rounded-xl">
               <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Graduation Rate</div>
               <div className="text-2xl font-bold text-text-main">98.4%</div>
            </div>
         </div>

         <div className="bg-bg-card border border-border rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
            <Users size={32} className="mb-4 text-text-muted" />
            <h3 className="text-lg font-bold text-text-main mb-2 tracking-widest uppercase">Student Analytics Terminal</h3>
            <p className="text-sm font-medium text-text-muted max-w-sm">Detailed interactive visualization of global student demographics.</p>
         </div>
      </div>
    );
}
