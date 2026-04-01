import PageHeader from '../../components/PageHeader';

export default function AdminSubjects() {
  const subjects = [
    { id: '1', name: 'Mathematics', code: 'MAT-12', teachers: '3', classes: '5' },
    { id: '2', name: 'Physics', code: 'PHY-12', teachers: '2', classes: '4' },
    { id: '3', name: 'English Literature', code: 'ENG-11', teachers: '4', classes: '8' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Curriculum & Subjects" 
        subtitle="Manage educational subjects, course codes, and department workloads."
        action={{ label: 'New Subject', icon: 'ph-book-open' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjects.map(sub => (
          <div key={sub.id} className="bg-bg-card border border-border rounded-3xl p-6 group hover:border-accent/40 shadow-xl shadow-black/10 transition-all">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-bg-sidebar border border-border flex items-center justify-center text-accent text-xl font-black">
                {sub.code.split('-')[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-bold truncate tracking-tight">{sub.name}</h4>
                <p className="text-text-muted text-[10px] font-black uppercase tracking-widest">{sub.code}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-t border-border/50 text-[11px] font-bold text-text-muted">
              <span>Allocated Teachers</span>
              <span className="text-white bg-white/5 py-1 px-3 rounded-lg border border-border/30">{sub.teachers} Staff</span>
            </div>
            <div className="flex items-center justify-between py-3 border-t border-border/50 text-[11px] font-bold text-text-muted mb-2">
              <span>Classes Taught</span>
              <span className="text-white bg-white/5 py-1 px-3 rounded-lg border border-border/30">{sub.classes} Groups</span>
            </div>
            
            <button className="w-full py-3 rounded-2xl bg-bg-sidebar border border-border text-white text-xs font-black hover:bg-accent hover:border-accent transition-all uppercase tracking-widest">Subject Metrics</button>
          </div>
        ))}
      </div>
    </div>
  );
}
