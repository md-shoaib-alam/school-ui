import PageHeader from '../../components/PageHeader';

export default function FinanceConcessionPage() {
  const concessions = [
    { id: '1', student: 'Sarah Wilson', class: '10A', reason: 'Sibling Waiver', amount: '2,500', status: 'Approved' },
    { id: '2', student: 'David Brown', class: '8C', reason: 'Scholarship (Academic)', amount: '5,000', status: 'Approved' },
    { id: '3', student: 'Maria Garcia', class: '12B', reason: 'Special Category', amount: '1,500', status: 'Pending Approval' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="Fees Concessions"
        subtitle="Manage and track scholarships, sibling waivers, and early-payment discounts."
        action={{ label: 'Apply New Concession', icon: 'ph-plus' }}
      />
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/10">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Student</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Concession Reason</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Amount (Rs)</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {concessions.map(c => (
              <tr key={c.id} className="hover:bg-bg-sidebar/5">
                <td className="p-4">
                  <div className="text-sm font-bold">{c.student}</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase">{c.class}</div>
                </td>
                <td className="p-4 text-sm font-medium">{c.reason}</td>
                <td className="p-4 text-sm text-center font-bold text-accent">{c.amount}</td>
                <td className="p-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${c.status === 'Approved' ? 'text-success' : 'text-warning'}`}>{c.status}</span>
                </td>
                <td className="p-4 text-right">
                   <button className="text-[10px] font-bold text-accent uppercase hover:underline">Edit Policy</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
