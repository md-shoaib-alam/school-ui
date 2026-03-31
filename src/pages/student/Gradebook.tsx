import PageHeader from '../../components/PageHeader';
import { studentGradebook } from '../../data/studentData';

export default function StudentGradebook() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Account Academic Results" 
        subtitle="Manage your performance summaries, report cards and final evaluations."
        action={{ label: 'Generate PDF Reports', icon: 'ph-file-arrow-down' }}
      />

      <div className="bg-bg-card border border-border rounded-[40px] overflow-hidden shadow-2xl">
        <div className="p-10 border-b border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-accent/10 p-5 rounded-[24px] border border-accent/20">
              <i className="ph ph-graduation-cap text-4xl text-accent shadow-glow" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white tracking-tighter mb-1">Noah Anderson</h3>
              <div className="text-[11px] text-text-muted font-black uppercase tracking-widest flex items-center gap-2">
                <span className="text-accent">Roll No: Springfield-2024-042</span>
                <span className="text-[#444]">|</span>
                <span>Grade 11B - Science Track</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-bg-sidebar/50 border border-border rounded-[24px] px-8">
            <div className="text-center">
              <div className="text-[11px] text-text-muted font-bold tracking-widest uppercase mb-1">Overall GPA</div>
              <div className="text-3xl font-black text-white tracking-tighter">3.88</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-[11px] text-text-muted font-bold tracking-widest uppercase mb-1">Attendance</div>
              <div className="text-3xl font-black text-success tracking-tighter">94%</div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/30 border-b border-border text-text-muted font-black uppercase tracking-[0.2em] text-[10px]">
                <th className="px-10 py-6">Subject Name</th>
                <th className="px-10 py-6">Mid-Term Grade</th>
                <th className="px-10 py-6">Attendance %</th>
                <th className="px-10 py-6">Final Status</th>
                <th className="px-10 py-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {studentGradebook.map((record, i) => (
                <tr key={i} className="hover:bg-white/[0.01] transition-all group">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <div className="text-lg font-black text-white tracking-tight">{record.subject}</div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-xl text-white font-black text-lg shadow-sm">
                      {record.midTerm}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="text-lg font-black text-white flex items-center gap-2">
                      {record.attendance}
                      <span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]" />
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-[11px] font-black uppercase tracking-widest py-2 px-4 rounded-xl border border-dashed border-border text-text-muted bg-bg-sidebar/50">
                      {record.final}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <button className="text-accent underline font-black text-xs hover:text-white transition-colors">
                      View Details
                    </button>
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
