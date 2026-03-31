import PageHeader from '../../components/PageHeader';
import { teacherGradebook } from '../../data/teacherData';

export default function TeacherGradebook() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Gradebook & Assessment" 
        subtitle="Track student results, participation and manage academic evaluations for your departments."
        action={{ label: 'Generate Reports', icon: 'ph-file-arrow-down' }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-bg-card border border-border rounded-[32px] overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-border flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <i className="ph ph-list-numbers text-accent" />
                Student Performance Registry
              </h3>
              <div className="flex gap-2">
                <select className="bg-bg-sidebar border border-border text-text-muted text-xs p-2.5 rounded-xl outline-none hover:border-accent transition-colors">
                  <option>Grade 12A - Math</option>
                  <option>Grade 11B - Calculus</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-sidebar/30 border-b border-border text-text-muted font-bold uppercase tracking-widest text-[11px]">
                    <th className="px-8 py-5">Student Information</th>
                    <th className="px-8 py-5">Attendance</th>
                    <th className="px-8 py-5">Last Exam</th>
                    <th className="px-8 py-5">Grade</th>
                    <th className="px-8 py-5">Performance</th>
                    <th className="px-8 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {teacherGradebook.map((record, i) => (
                    <tr key={i} className="hover:bg-white/[0.01] transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img 
                            src={`https://i.pravatar.cc/150?u=${record.studentId}`} 
                            alt={record.name} 
                            className="w-10 h-10 rounded-xl border border-white/10 group-hover:scale-110 transition-transform"
                          />
                          <div>
                            <div className="text-sm font-bold text-white mb-0.5">{record.name}</div>
                            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold font-mono">ID: SH-24-{record.studentId.padStart(3, '0')}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{record.attendance}</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${parseInt(record.attendance) > 90 ? 'bg-success shadow-[0_0_8px_var(--color-success)]' : 'bg-warning'}`} />
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm text-text-muted font-medium">{record.lastExam}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-xl text-accent font-black text-sm shadow-sm">
                          {record.grade}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`text-[10px] uppercase font-black tracking-widest py-1.5 px-3 rounded-full border ${
                          record.performance === 'Exemplary' ? 'bg-success/10 text-success border-success/20' :
                          'bg-accent/10 text-accent border-accent/20'
                        }`}>
                          {record.performance}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <button className="text-text-muted hover:text-white transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100">
                          <i className="ph ph-pencil-simple text-xl" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-bg-card border border-border rounded-[28px] p-8 shadow-xl">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white">
              <i className="ph ph-chart-pie text-accent" />
              Distribution
            </h3>
            <div className="space-y-4">
              {[
                { label: 'A Grade', count: 12, color: 'bg-accent' },
                { label: 'B Grade', count: 8, color: 'bg-success' },
                { label: 'C Grade', count: 3, color: 'bg-warning' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase">
                    <span>{item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} shadow-lg`} style={{ width: `${(item.count/23)*100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-[28px] p-8 shadow-inner">
            <h3 className="text-lg font-bold mb-4 text-accent">Quick Tip</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Final semester grades are due in 12 days. Ensure all internal assessments are uploaded.
            </p>
            <button className="mt-4 text-[13px] text-white bg-accent py-2 px-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-[0_4px_12px_var(--color-accent-glow)]">
              Open Deadline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
