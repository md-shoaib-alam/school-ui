import PageHeader from '../../components/PageHeader';
import { studentCurriculum } from '../../data/studentData';

export default function StudentCurriculum() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Grade 11B Curriculum" 
        subtitle="Manage your courses, track syllabus completion and access resources."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studentCurriculum.map((cur) => (
          <div key={cur.id} className="bg-bg-card border border-border rounded-3xl p-6 hover:scale-[1.02] shadow-sm transition-all duration-300">
            <div className="flex items-start justify-between mb-8">
              <div className="bg-accent/10 p-3 rounded-2xl border border-accent/20 shadow-inner">
                <i className="ph ph-notebook text-2xl text-accent" />
              </div>
              <div className="flex flex-col gap-1 text-[10px] bg-bg-sidebar/50 px-3 py-1 rounded-full border border-border text-text-muted font-bold uppercase tracking-widest">
                <span>Last Study:</span>
                <span className="text-white">{cur.lastUpdated}</span>
              </div>
            </div>
            
            <h3 className="text-xl font-black text-white mb-2">{cur.subject}</h3>
            <p className="text-sm text-text-muted mb-8 leading-relaxed">
              Standard syllabus covering all foundational topics in {cur.subject.toLowerCase()} for Grade 11.
            </p>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest">
                <span className="text-text-muted">My Progress</span>
                <span className="text-accent">{cur.completion}%</span>
              </div>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-1000 ease-in-out shadow-[0_0_8px_var(--color-accent-glow)]" 
                  style={{ width: `${cur.completion}%` }}
                />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button className="flex-1 bg-accent text-white font-bold py-3 px-4 rounded-xl text-xs hover:bg-accent/90 transition-all shadow-[0_4px_12px_var(--color-accent-glow)]">
                  Resume Lesson
                </button>
                <button className="p-3 aspect-square bg-bg-sidebar border border-border rounded-xl text-text-muted hover:text-white hover:border-accent/30 transition-all">
                  <i className="ph ph-folder-open text-lg" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
