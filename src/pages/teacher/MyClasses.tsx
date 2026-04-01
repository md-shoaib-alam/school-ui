import PageHeader from '../../components/PageHeader';
import { teacherCurriculum } from '../../data/teacherData';

export default function MyClasses() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="My Classes" 
        subtitle="View and manage all classroom sections and subjects assigned to you."
        action={{ label: 'Class Schedule', icon: 'ph-calendar-blank' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherCurriculum.map((cls) => (
          <div key={cls.id} className="bg-bg-card border border-border hover:border-accent/40 rounded-3xl p-6 transition-all group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <i className="ph ph-presentation-chart text-2xl" />
              </div>
              <span className="px-3 py-1 rounded-full bg-bg-sidebar/50 border border-border text-[10px] font-bold text-text-muted uppercase">
                {cls.grade}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{cls.subject}</h3>
            <p className="text-sm text-text-muted mb-6 line-clamp-2">
              Advanced curriculum for {cls.grade} students focusing on core principles and practical exercises.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/50">
              <div>
                <div className="text-[10px] text-text-muted font-bold uppercase mb-1">Students</div>
                <div className="text-lg font-bold text-white">32 Active</div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted font-bold uppercase mb-1">Performance</div>
                <div className="text-lg font-bold text-success">84% Avg.</div>
              </div>
            </div>

            <button className="w-full mt-6 bg-bg-sidebar hover:bg-bg-hover text-sm font-medium py-3 rounded-xl border border-border transition-colors">
              Manage Classroom
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
