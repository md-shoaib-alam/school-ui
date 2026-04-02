import PageHeader from '../../components/PageHeader';

export default function HolidaysPage() {
  const holidays = [
    { id: '1', date: '2024-04-10', name: 'Eid-ul-Fitr', type: 'Public', status: 'Upcoming' },
    { id: '2', date: '2024-05-01', name: 'Labour Day', type: 'Public', status: 'Upcoming' },
    { id: '3', date: '2024-06-17', name: 'Summer Break', type: 'Academic', status: 'Planned' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="Holiday Management"
        subtitle="Manage academic breaks and public holidays for the current session."
        action={{ label: 'Add Holiday', icon: 'ph-plus' }}
      />
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/10">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Date</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Holiday Name</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Type</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {holidays.map(h => (
              <tr key={h.id} className="hover:bg-bg-sidebar/5">
                <td className="p-4 text-sm font-medium">{h.date}</td>
                <td className="p-4 text-sm font-bold">{h.name}</td>
                <td className="p-4 text-center">
                   <span className="text-[10px] font-bold border border-border px-2 py-1 rounded bg-bg-sidebar">{h.type}</span>
                </td>
                <td className="p-4 text-right">
                  <span className="text-[10px] font-black uppercase text-accent">{h.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
