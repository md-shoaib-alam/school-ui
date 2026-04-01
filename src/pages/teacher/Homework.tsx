import PageHeader from '../../components/PageHeader';
import { teacherAssignments } from '../../data/teacherData';

export default function TeacherHomework() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Homework Manager" 
        subtitle="Create, distribute and grade homework for your students."
        action={{ label: 'Assign New', icon: 'ph-plus' }}
      />

      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative group">
          <i className="ph ph-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent transition-colors" />
          <input 
            type="text" 
            placeholder="Search homework by title or subject..." 
            className="w-full bg-bg-card border border-border rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherAssignments.map((homework) => (
          <div key={homework.id} className="bg-bg-card border border-border hover:border-accent/40 rounded-2xl p-6 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <button className="text-text-muted hover:text-white transition-colors">
                <i className="ph ph-dots-three-outline" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <i className="ph ph-scroll text-2xl" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{homework.title}</h3>
                <p className="text-xs text-text-muted font-medium">{homework.subject}</p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border/50">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-text-muted">
                  <i className="ph ph-calendar" /> Due Date
                </div>
                <span className="text-white font-bold">{homework.dueDate}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-text-muted">
                  <i className="ph ph-users" /> Feedback Issued
                </div>
                <span className="text-accent font-bold">{homework.submissions} / {homework.total}</span>
              </div>
              
              <div className="w-full bg-bg-sidebar/50 h-2 rounded-full mt-2 relative">
                <div 
                  className="bg-accent h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_var(--color-accent-glow)]" 
                  style={{ width: `${(homework.submissions / homework.total) * 100}%` }}
                />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button className="flex-1 bg-bg-sidebar hover:bg-bg-hover text-sm font-bold py-3 rounded-xl border border-border transition-colors">
                Submissions
              </button>
              <button className="p-3 bg-accent/10 hover:bg-accent/20 text-accent rounded-xl transition-colors aspect-square flex items-center justify-center">
                <i className="ph ph-pencil-simple text-xl" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
