import PageHeader from '../../components/PageHeader';

export default function AdminSections() {
  const sections = [
    { id: '1', name: 'Science-A', class: 'Grade 12', students: '42', room: 'R-101' },
    { id: '2', name: 'Commerce-B', class: 'Grade 11', students: '38', room: 'R-204' },
    { id: '3', name: 'Arts-C', class: 'Grade 12', students: '35', room: 'R-105' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Institutional Sections" 
        subtitle="Manage academic subdivisions, classroom assignments, and student capacities."
        action={{ label: 'Create New Section', icon: 'ph-plus' }}
      />

      <div className="bg-bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Section Name</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Grade Level</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Classroom</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Strength</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sections.map(sec => (
                <tr key={sec.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5 whitespace-nowrap text-sm font-bold text-white">{sec.name}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-text-muted font-bold">{sec.class}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-white/80 font-bold">{sec.room}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-white font-black">{sec.students}</td>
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
