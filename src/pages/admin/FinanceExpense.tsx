import PageHeader from '../../components/PageHeader';

export default function FinanceExpensePage() {
  const expenses = [
    { id: '1', date: '2024-03-25', category: 'Utilities', description: 'Monthly Electricity & Water', amount: '15,400', status: 'Paid' },
    { id: '2', date: '2024-03-27', category: 'Maintenance', description: 'IT Lab HVAC Repair', amount: '8,200', status: 'Paid' },
    { id: '3', date: '2024-04-01', category: 'Staff Salary', description: 'March 2024 Payroll', amount: '450,000', status: 'Pending Verification' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="Expense Tracker"
        subtitle="Manage and audit institutional spending across all departments."
        action={{ label: 'Record New Expense', icon: 'ph-plus' }}
      />
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/10">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Transaction Date</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Category</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Description</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Amount (Rs)</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {expenses.map(e => (
              <tr key={e.id} className="hover:bg-bg-sidebar/5">
                <td className="p-4 text-sm font-medium">{e.date}</td>
                <td className="p-4 text-sm font-bold text-accent uppercase tracking-widest">{e.category}</td>
                <td className="p-4 text-sm font-medium">{e.description}</td>
                <td className="p-4 text-sm font-black text-right">{e.amount}</td>
                <td className="p-4 text-right">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${e.status === 'Paid' ? 'text-success' : 'text-warning'}`}>{e.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
