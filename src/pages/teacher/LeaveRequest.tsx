import PageHeader from '../../components/PageHeader';

export default function LeaveRequest() {
  return (
    <div className="space-y-8 animate-element pb-12">
      <PageHeader 
        title="Leave Management" 
        subtitle="Apply for leave or track your application status."
        action={{ label: 'Past Records', icon: 'ph-clock-counter-clockwise' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Casual Leaves', balanced: 12, total: 15, color: 'bg-accent' },
          { label: 'Sick Leaves', balanced: 6, total: 10, color: 'bg-danger' },
          { label: 'Earned Leaves', balanced: 24, total: 30, color: 'bg-success' },
        ].map((item, i) => (
          <div key={i} className="bg-bg-card border border-border rounded-2xl p-6 shadow-lg shadow-black/20">
            <div className="text-[11px] text-text-muted font-bold uppercase mb-2">{item.label}</div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-black text-white">{item.balanced} <span className="text-sm font-medium text-text-muted">/ {item.total}</span></span>
              <div className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-text-muted text-xs font-bold bg-bg-sidebar/50">
                {Math.round((item.balanced / item.total) * 100)}%
              </div>
            </div>
            <div className="mt-4 h-1.5 bg-border rounded-full overflow-hidden">
               <div className={`h-full ${item.color} shadow-lg`} style={{ width: `${(item.balanced/item.total)*100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-bg-card border border-border rounded-[32px] p-8 shadow-2xl overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-8 opacity-10 -rotate-12 transition-transform group-hover:scale-110">
          <i className="ph ph-envelope-open text-[120px]" />
        </div>
        
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <i className="ph ph-note-pencil text-accent" />
          Request Leave Application
        </h3>

        <form className="space-y-8 relative z-[1]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Leave Type</label>
              <select className="w-full bg-bg-sidebar/50 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none ring-1 ring-accent/10 transition-all font-bold">
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Maternity/Paternity Leave</option>
                <option>Personal Reason</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Substitute Teacher</label>
              <input type="text" placeholder="e.g. Prof. David Miller" className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all placeholder:text-text-muted/40 font-medium" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Start Date</label>
              <input type="date" className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all font-bold" />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">End Date</label>
              <input type="date" className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all font-bold" />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Reason for Absence</label>
            <textarea placeholder="Please describe clearly your reason for leave..." className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-6 py-5 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all min-h-[160px] resize-none placeholder:text-text-muted/40 leading-relaxed" />
          </div>

          <button className="w-full bg-accent text-white font-black py-5 px-8 rounded-2xl text-[16px] tracking-widest uppercase transition-all hover:bg-accent/90 hover:scale-[1.01] shadow-[0_10px_30px_rgba(99,102,241,0.3)] shadow-accent/20">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
