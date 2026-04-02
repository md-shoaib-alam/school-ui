import PageHeader from '../../components/PageHeader';

export default function SessionYearPage() {
  const sessions = [
    { id: '1', year: '2023-24', start: 'April 2023', end: 'March 2024', status: 'Archive' },
    { id: '2', year: '2024-25', start: 'April 2024', end: 'March 2025', status: 'Active' },
    { id: '3', year: '2025-26', start: 'April 2025', end: 'March 2026', status: 'Planned' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="Session Year Management"
        subtitle="Configure academic years, define start/end dates, and manage session archiving."
        action={{ label: 'Add New Session', icon: 'ph-calendar-plus' }}
      />
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/10">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Academic Year</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Cycle Duration</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Status</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sessions.map(s => (
              <tr key={s.id} className="hover:bg-bg-sidebar/5">
                <td className="p-4 text-sm font-black">{s.year}</td>
                <td className="p-4 text-xs text-center text-text-muted font-bold uppercase">{s.start} — {s.end}</td>
                <td className="p-4 text-right">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 border border-border rounded ${s.status === 'Active' ? 'text-success bg-success/5' : 'text-text-muted'}`}>{s.status}</span>
                </td>
                <td className="p-4 text-right">
                   <button className="text-[10px] font-bold text-accent uppercase hover:underline">Configuration</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
