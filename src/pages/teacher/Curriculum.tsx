import PageHeader from '../../components/PageHeader';
import { teacherCurriculum } from '../../data/teacherData';
import type { CurriculumRecord } from '../../data/types';

export default function TeacherCurriculum() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Curriculum & Lesson Planning" 
        subtitle="Manage your department syllabus, course objectives and track completion status."
        action={{ label: 'Add Topic', icon: 'ph-plus' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherCurriculum.map((cur: CurriculumRecord) => (
          <div key={cur.id} className="bg-bg-card border border-border rounded-3xl p-6 hover:border-accent/40 shadow-sm transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div className="bg-accent/10 p-3 rounded-2xl border border-accent/20">
                <i className="ph ph-book-open text-2xl text-accent" />
              </div>
              <div className="text-[10px] bg-bg-sidebar/50 px-2.5 py-1 rounded-full border border-border text-text-muted font-bold uppercase">
                {cur.grade}
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{cur.subject}</h3>
            <p className="text-sm text-text-muted mb-6">
              Comprehensive study of {cur.subject.toLowerCase()} principles for current academic session.
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-text-muted">Completion Status</span>
                <span className="text-accent">{cur.completion}%</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-700 ease-out shadow-[0_0_8px_var(--color-accent-glow)]" 
                  style={{ width: `${cur.completion}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <i className="ph ph-clock" />
                  Last Updated: {cur.lastUpdated}
                </div>
                <button className="text-[13px] text-accent font-semibold hover:underline">Edit Plan</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-bg-card border border-border rounded-[28px] p-8 mt-4">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
          <i className="ph ph-list-checks text-success" />
          Recent Teaching Objectives
        </h3>
        <div className="space-y-5">
          {[
            { tag: 'Linear Equations', status: 'Done', date: 'Yesterday' },
            { tag: 'Polynomial Functions', status: 'In Progress', date: 'Today' },
            { tag: 'Probability', status: 'Pending', date: 'Next Week' },
          ].map((obj, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-bg-sidebar/50 border border-border rounded-2xl hover:bg-white/[0.01] transition-colors">
              <div className={`w-2.5 h-2.5 rounded-full ${
                obj.status === 'Done' ? 'bg-success' :
                obj.status === 'In Progress' ? 'bg-accent' :
                'bg-muted'
              }`} />
              <div className="flex-1">
                <div className="text-sm font-bold text-white">{obj.tag}</div>
                <div className="text-[11px] text-text-muted">{obj.date}</div>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                obj.status === 'Done' ? 'bg-success/10 text-success' :
                obj.status === 'In Progress' ? 'bg-accent/10 text-accent' :
                'bg-muted/10 text-muted'
              }`}>
                {obj.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
