import React from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Users, 
  MoreVertical 
} from 'lucide-react';

export const AllSchools: React.FC = () => {
  const schools = [
    { name: 'Heritage Academy', status: 'Active', pupils: 1240, location: 'New York' },
    { name: 'St. Mary\'s Secondary', status: 'Pending', pupils: 850, location: 'London' },
    { name: 'Dubai Global School', status: 'Active', pupils: 2100, location: 'Dubai' },
    { name: 'Oakwood International', status: 'Expired', pupils: 640, location: 'Delhi' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-main">All Schools</h1>
        <button className="flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-lg font-bold hover:opacity-90">
          <Plus size={18} /> Add New School
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search & Filter Bar */}
        <div className="md:col-span-2 lg:col-span-4 flex flex-col md:flex-row gap-4">
           <div className="flex-1 bg-bg-card border border-border rounded-lg flex items-center px-4 py-2 gap-3">
              <Search size={20} className="text-text-muted" />
              <input type="text" placeholder="Search schools..." className="bg-transparent border-none text-text-main outline-none w-full text-sm placeholder:text-text-muted" />
           </div>
           <button className="bg-bg-card border border-border text-text-main px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
              <Filter size={18} /> Filters
           </button>
        </div>

        {schools.map((school, i) => (
          <div key={i} className="bg-bg-card border border-border p-5 rounded-xl hover:border-accent/40 group relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 cursor-pointer">
                <MoreVertical size={18} className="text-text-muted" />
             </div>
             
             <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-lg bg-bg-hover flex items-center justify-center`}>
                   <Building2 size={24} className="text-accent" />
                </div>
                <div>
                   <h3 className="font-bold text-text-main text-lg leading-tight group-hover:text-accent transition-colors">{school.name}</h3>
                   <p className="text-xs text-text-muted tracking-widest uppercase font-semibold mt-1">ID-8120</p>
                </div>
             </div>

             <div className="space-y-3 mb-5">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                   <MapPin size={16} /> <span>{school.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                   <Users size={16} /> <span>{school.pupils.toLocaleString()} Enrolled</span>
                </div>
             </div>

             <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest ${
                  school.status === 'Active' ? 'bg-success/10 text-success' : 
                  school.status === 'Pending' ? 'bg-orange-500/10 text-orange-500' :
                  'bg-danger/10 text-danger'
                }`}>
                   {school.status}
                </span>
                <button className="text-xs font-bold text-accent hover:underline">
                   View Dashboard
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AddSchool: React.FC = () => {
    return (
      <div className="max-w-2xl mx-auto py-6 space-y-8 animate-fade-in">
         <div>
            <h1 className="text-2xl font-bold text-text-main">Register New School</h1>
            <p className="text-text-muted text-sm mt-1">Create a new institutional instance in the system.</p>
         </div>
  
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-bg-card border border-border p-8 rounded-xl shadow-sm">
               <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">School Name</label>
                  <input type="text" placeholder="e.g. Heritage Academy" className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-text-main outline-none focus:border-accent transition-all" />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">Subdomain</label>
                  <div className="flex items-center bg-bg-main border border-border rounded-lg px-4 py-3 gap-1">
                     <input type="text" placeholder="heritage" className="bg-transparent border-none text-text-main outline-none w-full text-sm" />
                     <span className="text-text-muted text-sm font-medium">.eduadmin.saas</span>
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">Admin Email</label>
                  <input type="email" placeholder="admin@school.com" className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-text-main outline-none focus:border-accent transition-all" />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">License Tier</label>
                  <select className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-text-main outline-none focus:border-accent transition-all">
                     <option>Standard Tier</option>
                     <option>Professional Tier</option>
                     <option>Enterprise Tier</option>
                  </select>
               </div>
         </div>
  
         <div className="flex justify-end gap-3 pt-6 border-t border-border">
            <button className="px-6 py-2.5 rounded-lg border border-border text-xs font-bold text-text-muted hover:bg-bg-hover transition-all">Discard</button>
            <button className="px-8 py-2.5 rounded-lg bg-accent text-white text-xs font-bold hover:shadow-[0_4px_12px_rgba(var(--color-accent-rgb),0.3)] transition-all uppercase tracking-widest">Provision School</button>
         </div>
      </div>
    );
  };
