import PageHeader from '../../components/PageHeader';
import { teacherGradebook } from '../../data/teacherData';

export default function MarksEntry() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Marks Entry Terminal" 
        subtitle="Quickly enter and update assessment results for your current classes."
        action={{ label: 'Publish Results', icon: 'ph-check-circle' }}
      />

      <div className="flex gap-4 mb-6">
        <select className="bg-bg-card border border-border rounded-xl px-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-accent outline-none font-bold">
          <option>Grade 12A - Mathematics</option>
          <option>Grade 11B - Calculus</option>
          <option>Grade 12C - Statistics</option>
        </select>
        <select className="bg-bg-card border border-border rounded-xl px-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-accent outline-none font-bold">
          <option>Mid-Term Assessment</option>
          <option>Weekly Quiz #3</option>
          <option>Class Participation</option>
        </select>
        <div className="flex-1" />
        <button className="bg-bg-card border border-border px-4 py-2.5 rounded-xl text-text-muted hover:border-accent/40 transition-colors flex items-center gap-2">
          <i className="ph ph-file-arrow-up" /> Import CSV
        </button>
      </div>

      <div className="bg-bg-card border border-border rounded-[32px] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border text-text-muted font-bold uppercase tracking-widest text-[11px]">
                <th className="px-8 py-5">Student / ID</th>
                <th className="px-8 py-5 text-center">Previous Avg</th>
                <th className="px-8 py-5">Marks Obtained (100)</th>
                <th className="px-8 py-5">Remarks / Comments</th>
                <th className="px-8 py-5 text-right pr-12">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {teacherGradebook.map((record) => (
                <tr key={record.studentId} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent text-xs font-bold ring-1 ring-accent/30 group-hover:scale-110 transition-transform">
                        {record.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white mb-0.5">{record.name}</div>
                        <div className="text-[10px] text-text-muted font-bold font-mono tracking-widest">SH-24-{record.studentId.padStart(3, '0')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-sm font-bold text-text-muted px-3 py-1.5 rounded-lg border border-border/50 bg-bg-sidebar/30">{record.attendance}</span>
                  </td>
                  <td className="px-8 py-6">
                    <input 
                      type="number" 
                      placeholder="00"
                      className="w-24 bg-bg-sidebar/50 border border-border rounded-xl px-4 py-2 text-sm text-center font-bold text-white focus:ring-2 focus:ring-accent outline-none ring-1 ring-accent/10 focus:bg-accent/5 transition-all"
                    />
                  </td>
                  <td className="px-8 py-6">
                    <input 
                      type="text" 
                      placeholder="Add observation..."
                      className="w-full bg-bg-sidebar/30 border border-border rounded-xl px-4 py-2 text-sm text-text-muted focus:ring-2 focus:ring-accent outline-none transition-all placeholder:text-text-muted/40"
                    />
                  </td>
                  <td className="px-8 py-6 text-right pr-12">
                    <button className="p-2 border border-border rounded-lg text-text-muted hover:text-success hover:border-success/40 transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100">
                      <i className="ph ph-floppy-disk text-xl" />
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
