import PageHeader from '../../components/PageHeader';
import MetricCard from '../../components/MetricCard';
import { financeMetrics, feeBreakdown, expenseCategories, recentTransactions } from '../../data/adminData';

export default function AdminFinance() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Fees & Financial Hub" 
        subtitle="Comprehensive oversight of school revenue, student fees and institutional expenses."
        action={{ label: 'Generate Reports', icon: 'ph-file-arrow-down' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financeMetrics.map((metric) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Fee Breakdown */}
          <div className="bg-bg-card border border-border rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <i className="ph ph-chart-bar text-accent" />
              Fee Collection Breakdown
            </h3>
            <div className="space-y-6">
              {feeBreakdown.map((item, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-sm font-bold text-white mb-1">{item.category}</div>
                      <div className="text-[11px] text-text-muted">Collected: <span className="text-success font-bold">{item.collected}</span> | Pending: <span className="text-danger font-bold">{item.pending}</span></div>
                    </div>
                    <div className="text-sm font-black text-accent">{item.percentage}%</div>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-1000 ease-out shadow-[0_0_8px_var(--color-accent-glow)]" 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-border flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <i className="ph ph-receipt text-accent" />
                Recent Ledger Transactions
              </h3>
              <button className="text-[13px] text-accent font-bold hover:underline">View All Ledger</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-sidebar/30 border-b border-border text-text-muted font-bold uppercase tracking-widest text-[10px]">
                    <th className="px-8 py-5">Student / Payee</th>
                    <th className="px-8 py-5">Fee Type</th>
                    <th className="px-8 py-5">Amount</th>
                    <th className="px-8 py-5">Date</th>
                    <th className="px-8 py-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/[0.01] transition-colors">
                      <td className="px-8 py-6">
                        <div className="text-sm font-bold text-white">{tx.studentName}</div>
                        <div className="text-[11px] text-text-muted">Springfield-ID-{tx.id}</div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm text-text-muted font-medium">{tx.type}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-sm font-black text-white">{tx.amount}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-sm text-text-muted">{tx.date}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            tx.status === 'Success' ? 'bg-success shadow-[0_0_8px_var(--color-success)]' :
                            tx.status === 'Pending' ? 'bg-warning' : 'bg-danger'
                          }`} />
                          <span className={`text-[11px] font-black uppercase tracking-widest ${
                            tx.status === 'Success' ? 'text-success' :
                            tx.status === 'Pending' ? 'text-warning' : 'text-danger'
                          }`}>{tx.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Expenditure Summary */}
          <div className="bg-bg-card border border-border rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3 text-white">
              <i className="ph ph-chart-pie text-danger" />
              Expenditure Summary
            </h3>
            <div className="space-y-6">
              {expenseCategories.map((exp, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center border border-border shrink-0" style={{ backgroundColor: `${exp.color}10`, color: exp.color }}>
                    <i className="ph ph-arrow-up-right font-bold" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{exp.name}</div>
                    <div className="text-[11px] text-text-muted">{exp.amount} Monthly</div>
                  </div>
                  <div className="text-[13px] font-black text-white">
                    {((parseInt(exp.amount.replace('$', '').replace(',', '')) / 68200) * 100).toFixed(0)}%
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 bg-bg-sidebar border border-border text-white font-bold py-4 rounded-2xl text-sm transition-all hover:border-danger/40">
              Review Operational Costs
            </button>
          </div>

          <div className="bg-success/10 border border-success/30 rounded-3xl p-8 shadow-inner">
            <i className="ph-fill ph-check-circle text-4xl text-success mb-4" />
            <h4 className="text-xl font-black text-white mb-2">Financial Health: High</h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Revenue collection is tracking 12% ahead of last year's Q1. Tuition adherence is remarkably high at 89%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
