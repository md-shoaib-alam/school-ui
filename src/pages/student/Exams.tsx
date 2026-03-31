import PageHeader from '../../components/PageHeader';
import { studentExams } from '../../data/studentData';

export default function StudentExams() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Upcoming Exams" 
        subtitle="Stay updated with your examination schedule, venues and key deadlines."
      />

      <div className="bg-accent/10 border border-accent/20 rounded-3xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 shadow-inner shadow-black/20">
        <div className="bg-accent/20 p-6 rounded-[32px] border border-accent/30 shadow-2xl">
          <i className="ph ph-calendar-star text-5xl text-accent drop-shadow-[0_0_12px_var(--color-accent-glow)]" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="text-2xl font-black text-white mb-2 tracking-tight">Mid-term Examinations Approach</h4>
          <p className="text-sm text-text-muted max-w-lg mb-6 leading-relaxed">
            The annual mid-term exams for Springfield High session 2024 are scheduled to start from next month. Ensure all study materials are reviewed and hall tickets are downloaded.
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <button className="bg-accent text-white font-black py-3 px-6 rounded-2xl text-[13px] transition-all hover:scale-[1.03] shadow-[0_4px_16px_var(--color-accent-glow)]">
              Download Hall Ticket
            </button>
            <button className="bg-bg-card border border-border text-white font-bold py-3 px-6 rounded-2xl text-[13px] hover:border-accent/40 transition-all">
              View Guidelines
            </button>
          </div>
        </div>
        <div className="bg-bg-sidebar border border-border p-4 rounded-3xl flex flex-col items-center justify-center min-w-[140px]">
          <div className="text-[11px] text-text-muted font-black uppercase tracking-widest mb-1">Days Remaining</div>
          <div className="text-5xl font-black text-white">12</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {studentExams.map((exam) => (
          <div key={exam.id} className="bg-bg-card border border-border rounded-[32px] p-8 hover:bg-white/[0.01] transition-all hover:-translate-y-1 shadow-xl">
            <div className="flex items-start justify-between mb-8">
              <div className="flex flex-col gap-1">
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border mb-3 w-fit ${
                  exam.status === 'Upcoming' ? 'bg-accent/10 text-accent border-accent/20' : 'bg-success/10 text-success border-success/20'
                }`}>
                  {exam.status}
                </span>
                <h3 className="text-3xl font-black text-white tracking-tighter">{exam.subject}</h3>
              </div>
              <div className="bg-accent/10 p-4 rounded-2xl border border-accent/20">
                <i className="ph ph-file-text text-2xl text-accent" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8 border-t border-border pt-8">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-text-muted">
                  <i className="ph ph-calendar" /> Date
                </div>
                <div className="text-xl font-black text-white">{exam.date}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-text-muted">
                  <i className="ph ph-clock" /> Start Time
                </div>
                <div className="text-xl font-black text-white">{exam.time}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-text-muted">
                  <i className="ph ph-map-pin" /> Venue
                </div>
                <div className="text-xl font-black text-white">{exam.venue}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-text-muted">
                  <i className="ph ph-notebook" /> Duration
                </div>
                <div className="text-xl font-black text-white">120 Mins</div>
              </div>
            </div>

            <button className="w-full bg-bg-sidebar border-2 border-border text-white font-black py-4 rounded-2xl text-sm transition-all hover:bg-accent hover:border-accent hover:shadow-[0_4px_16px_var(--color-accent-glow)]">
              Request Rescheduling
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
