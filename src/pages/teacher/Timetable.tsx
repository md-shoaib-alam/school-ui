import PageHeader from '../../components/PageHeader';
import { teacherTimetable } from '../../data/teacherData';
import type { ClassSchedule } from '../../data/types';

export default function TeacherTimetable() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Timetable Manager" 
        subtitle="View and manage your weekly teaching schedule and venue allocations."
        action={{ label: 'Export PDF', icon: 'ph-file-pdf' }}
      />

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Time Slot</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Subject / Section</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Venue</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Type</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {teacherTimetable.map((slot: ClassSchedule) => (
                <tr key={slot.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <i className="ph ph-clock text-accent" />
                      <span className="text-sm font-medium text-white">{slot.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div>
                      <div className="text-sm font-bold text-white mb-0.5">{slot.subject}</div>
                      <div className="text-[11px] text-text-muted">Springfield Main Campus</div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <i className="ph ph-map-pin" />
                      {slot.room}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      slot.type === 'Lecture' ? 'bg-accent/10 text-accent border border-accent/20' :
                      slot.type === 'Practical' ? 'bg-success/10 text-success border border-success/20' :
                      'bg-warning/10 text-warning border border-warning/20'
                    }`}>
                      {slot.type}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="p-2 hover:bg-bg-hover rounded-lg text-text-muted transition-colors">
                      <i className="ph ph-dots-three" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <i className="ph ph-info text-accent" />
            Quick Summary
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-bg-sidebar/50 rounded-xl border border-border">
              <div className="text-[11px] text-text-muted font-bold uppercase mb-1">Total Classes</div>
              <div className="text-2xl font-bold text-white">4 Today</div>
            </div>
            <div className="p-4 bg-bg-sidebar/50 rounded-xl border border-border">
              <div className="text-[11px] text-text-muted font-bold uppercase mb-1">Lab Hours</div>
              <div className="text-2xl font-bold text-white">1.5 hrs</div>
            </div>
          </div>
        </div>
        
        <div className="bg-bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <i className="ph ph-warning-circle text-warning" />
            Venue Updates
          </h3>
          <p className="text-sm text-text-muted mb-4">
            Room 302 will be closed for maintenance on Thursday. Please check the alternate venue list.
          </p>
          <button className="text-sm text-accent font-medium hover:underline">Download Alternative Venues</button>
        </div>
      </div>
    </div>
  );
}
