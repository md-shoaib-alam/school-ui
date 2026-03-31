import PageHeader from '../../components/PageHeader';
import { studentTimetable } from '../../data/studentData';

export default function StudentTimetable() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="My Timetable" 
        subtitle="Track your daily classes, laboratory sessions and study periods."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studentTimetable.map((slot) => (
          <div key={slot.id} className="bg-bg-card border border-border rounded-3xl p-6 hover:border-accent transition-all shadow-lg group">
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-black text-white">{slot.time}</div>
              <div className="bg-accent/10 p-2.5 rounded-xl border border-accent/20">
                <i className="ph ph-clock text-xl text-accent" />
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2">{slot.subject}</h3>
            <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
              <span className="flex items-center gap-1.5 bg-bg-sidebar px-3 py-1.5 rounded-lg border border-border">
                <i className="ph ph-map-pin" />
                Room {slot.room}
              </span>
              <span className="flex items-center gap-1.5 bg-bg-sidebar px-3 py-1.5 rounded-lg border border-border">
                <i className="ph ph-tag" />
                {slot.type}
              </span>
            </div>

            <button className="w-full bg-bg-sidebar border border-border text-white text-[13px] font-bold py-3 rounded-2xl hover:bg-accent hover:border-accent hover:shadow-[0_4px_12px_var(--color-accent-glow)] transition-all">
              Join Online Session
            </button>
          </div>
        ))}

        <div className="bg-accent/5 border border-dashed border-accent/30 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center mb-4">
            <i className="ph ph-plus text-2xl text-accent" />
          </div>
          <h4 className="text-white font-bold mb-1">Add Extra Lesson</h4>
          <p className="text-xs text-text-muted">Register for extra classes or workshops.</p>
        </div>
      </div>
    </div>
  );
}
