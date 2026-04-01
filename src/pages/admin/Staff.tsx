import PageHeader from '../../components/PageHeader';

export default function AdminStaff() {
  const staff = [
    { id: '1', name: 'Robert Wilson', role: 'Security Manager', status: 'On-Duty', email: 'robert.w@school.edu' },
    { id: '2', name: 'James Thompson', role: 'Facilities & Maintenance', status: 'Active', email: 'james.t@school.edu' },
    { id: '3', name: 'Emily Davis', role: 'Front Desk Admin', status: 'Active', email: 'emily.d@school.edu' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Administrative Staff" 
        subtitle="Manage profiles for non-teaching personnel, facility managers, and support staff."
        action={{ label: 'Register Staff', icon: 'ph-identification-card' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map(member => (
          <div key={member.id} className="bg-bg-card border border-border rounded-3xl p-6 group hover:border-accent/40 shadow-xl shadow-black/10 transition-all">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-bg-sidebar flex items-center justify-center text-text-muted text-2xl font-black border border-border group-hover:text-accent group-hover:border-accent/30 transition-all">
                {member.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-bold truncate">{member.name}</h4>
                <p className="text-accent text-[10px] font-black uppercase tracking-widest leading-none mt-1">{member.role}</p>
              </div>
            </div>
            <div className="space-y-3 mb-6 bg-bg-sidebar/30 p-4 rounded-2xl border border-border/50">
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-muted font-bold">Email Address</span>
                <span className="text-white font-bold truncate max-w-[150px]">{member.email}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-muted font-bold">Current Status</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                  member.status === 'On-Duty' ? 'bg-success/10 border border-success/30 text-success' : 'bg-success/10 border border-success/20 text-success/60'
                }`}>{member.status}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-3 rounded-xl bg-bg-sidebar border border-border text-white text-xs font-bold hover:bg-accent hover:border-accent transition-all">Edit Info</button>
              <button className="px-4 rounded-xl bg-bg-sidebar border border-border text-text-muted hover:text-danger hover:border-danger/30 transition-all">
                <i className="ph ph-trash" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
