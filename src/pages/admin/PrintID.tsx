import PageHeader from '../../components/PageHeader';

export default function PrintIDPage() {
  const students = [
    { id: '1', roll: '2024-001', name: 'James Wilson', class: 'Grade 10A', status: 'Ready' },
    { id: '2', roll: '2024-002', name: 'Emily Chen', class: 'Grade 10A', status: 'Ready' },
    { id: '3', roll: '2024-015', name: 'Michael Davis', class: 'Grade 9B', status: 'In Review' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="ID Card Generation"
        subtitle="Manage and print school identity cards for students and faculty."
        action={{ label: 'Print All Ready', icon: 'ph-printer' }}
      />
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/10">
              <th className="p-4 text-[10px] font-bold text-text-muted uppercase">Student Info</th>
              <th className="p-4 text-[10px] font-bold text-text-muted uppercase text-center">Class</th>
              <th className="p-4 text-[10px] font-bold text-text-muted uppercase text-center">Status</th>
              <th className="p-4 text-[10px] font-bold text-text-muted uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students.map(s => (
              <tr key={s.id} className="hover:bg-bg-sidebar/5 transition-colors">
                <td className="p-4">
                  <div className="text-sm font-bold">{s.name}</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase">Roll: {s.roll}</div>
                </td>
                <td className="p-4 text-[10px] text-center font-bold">{s.class}</td>
                <td className="p-4 text-center">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${s.status === 'Ready' ? 'text-success' : 'text-warning'}`}>{s.status}</span>
                </td>
                <td className="p-4 text-right">
                  <button className="bg-bg-sidebar border border-border px-3 py-1 rounded text-[10px] font-bold uppercase hover:bg-accent hover:text-white">Print Preview</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
