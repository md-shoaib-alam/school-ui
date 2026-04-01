import PageHeader from '../../components/PageHeader';

export default function AdminClasses() {
  const classes = [
    { id: '1', grade: 'Grade 12A', section: 'Science', students: '42', teacher: 'Dr. Sarah Smith', status: 'Active' },
    { id: '2', grade: 'Grade 11B', section: 'Commerce', students: '38', teacher: 'Prof. John Doe', status: 'Active' },
    { id: '3', grade: 'Grade 12C', section: 'Arts', students: '35', teacher: 'Mrs. Emily Brown', status: 'Active' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Class Management" 
        subtitle="Global configuration of all academic classes, sections, and classroom assignments."
        action={{ label: 'New Class Profile', icon: 'ph-plus' }}
      />

      <div className="bg-bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Grade / Section</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Total Students</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Class In-charge</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Status</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {classes.map(cls => (
                <tr key={cls.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center text-accent text-xs font-black">
                        {cls.grade.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-white">{cls.grade} - {cls.section}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-text-muted font-bold">{cls.students} Enrolled</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-white font-bold">{cls.teacher}</td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1 rounded-full border border-success/30 bg-success/10 text-success text-[10px] font-black uppercase tracking-wider">Active</span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-accent text-xs font-black hover:underline uppercase tracking-widest">Edit Details</button>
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
