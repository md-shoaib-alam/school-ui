import PageHeader from '../../components/PageHeader';
import { teacherAttendance } from '../../data/teacherData';

export default function TeacherAttendance() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Attendance Tracker" 
        subtitle="Mark and monitor student attendance for your active classes."
        action={{ label: 'Generate Report', icon: 'ph-file-text' }}
      />

      <div className="flex gap-4 mb-6">
        <select className="bg-bg-card border border-border rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-accent outline-none">
          <option>Grade 12A - Mathematics</option>
          <option>Grade 11B - Calculus</option>
          <option>Grade 12C - Statistics</option>
        </select>
        <div className="flex-1 flex gap-2 overflow-x-auto pb-2">
          {['All Students', 'Present', 'Absent', 'Late'].map(filter => (
            <button key={filter} className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
              filter === 'All Students' ? 'bg-accent text-white' : 'bg-bg-card border border-border text-text-muted hover:border-accent/50'
            }`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Student Name</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Date</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Class</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Status</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {teacherAttendance.map((record) => (
                <tr key={record.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                        {record.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-white">{record.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-text-muted">{record.date}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-text-muted">{record.class}</span>
                  </td>
                  <td className="px-6 py-5">
                    <select 
                      defaultValue={record.status}
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-transparent outline-none ${
                        record.status === 'Present' ? 'text-success border-success/30' :
                        record.status === 'Late' ? 'text-warning border-warning/30' :
                        'text-danger border-danger/30'
                      }`}
                    >
                      <option className="bg-bg-card">Present</option>
                      <option className="bg-bg-card">Late</option>
                      <option className="bg-bg-card">Absent</option>
                    </select>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-accent text-sm font-medium hover:underline">Edit Notes</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
