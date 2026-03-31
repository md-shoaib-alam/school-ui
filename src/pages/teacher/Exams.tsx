import PageHeader from '../../components/PageHeader';
import { teacherExams } from '../../data/teacherData';
import type { ExamRecord } from '../../data/types';

export default function TeacherExams() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Exam Controller" 
        subtitle="Manage upcoming assessments, invigilations and examination sessions."
        action={{ label: 'Schedule Exam', icon: 'ph-plus' }}
      />

      <div className="flex gap-4 items-center p-4 bg-bg-card border border-border rounded-2xl mb-8">
        <div className="bg-warning/10 p-2.5 rounded-xl border border-warning/20">
          <i className="ph ph-warning-circle text-2xl text-warning" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white mb-0.5">Invigilation Duty Assigned</h4>
          <p className="text-[13px] text-text-muted">
            You have an upcoming duty for Math Mid-term on Apr 15. Please report 15 mins early.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {teacherExams.map((exam: ExamRecord) => (
          <div key={exam.id} className="bg-bg-sidebar border border-border rounded-[28px] p-8 hover:bg-white/[0.01] transition-all hover:scale-[1.01] shadow-lg shadow-black/20">
            <div className="flex items-start justify-between mb-8">
              <div className="flex flex-col gap-1">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border mb-2 w-fit ${
                  exam.status === 'Upcoming' ? 'bg-accent/10 text-accent border-accent/20' :
                  exam.status === 'Completed' ? 'bg-success/10 text-success border-success/20' :
                  'bg-danger/10 text-danger border-danger/20'
                }`}>
                  {exam.status}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">{exam.subject}</h3>
              </div>
              <div className="bg-accent/10 p-3 rounded-2xl border border-accent/20">
                <i className="ph ph-calendar-check text-2xl text-accent" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                  <i className="ph ph-calendar" /> Date
                </div>
                <div className="text-lg font-bold text-white">{exam.date}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                  <i className="ph ph-clock" /> Time Slot
                </div>
                <div className="text-lg font-bold text-white">{exam.time}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                  <i className="ph ph-map-pin" /> Venue
                </div>
                <div className="text-lg font-bold text-white">{exam.venue}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                  <i className="ph ph-users" /> Role
                </div>
                <div className="text-lg font-bold text-white">Supervisor</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex-1 bg-accent text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all hover:bg-accent/90 hover:scale-[1.02] shadow-[0_4px_20px_var(--color-accent-glow)]">
                View Seating Plan
              </button>
              <button className="p-3.5 aspect-square bg-bg-card border border-border rounded-2xl text-text-muted hover:text-white hover:border-accent/40 transition-all">
                <i className="ph ph-download-simple text-xl" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
