import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import {
  currentPlan,
  enterprisePlan,
  subscriptionDaysRemaining,
  invoices,
} from '../../data/adminData';
import type { InvoiceRecord, PlanFeature } from '../../data/types';

const invoiceColumns = [
  {
    key: 'date',
    header: 'Invoice Date',
    render: (inv: InvoiceRecord) => inv.date,
  },
  {
    key: 'invoiceId',
    header: 'ID Number',
    render: (inv: InvoiceRecord) => <span className="font-mono">{inv.invoiceId}</span>,
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (inv: InvoiceRecord) => <span className="font-semibold">{inv.amount}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (inv: InvoiceRecord) => {
      const statusColors: Record<string, string> = {
        paid: 'bg-[rgba(6,214,160,0.1)] text-success',
        pending: 'bg-[rgba(245,158,11,0.1)] text-[#f59e0b]',
        overdue: 'bg-[rgba(239,71,111,0.1)] text-danger',
      };
      return (
        <span className={`py-1 px-2 rounded-md text-xs ${statusColors[inv.status.toLowerCase()] || ''}`}>
          {inv.status}
        </span>
      );
    },
  },
  {
    key: 'action',
    header: 'Action',
    align: 'right' as const,
    render: () => (
      <button className="bg-transparent border-none text-accent cursor-pointer flex items-center gap-1 text-sm hover:underline">
        <i className="ph ph-download-simple" /> PDF
      </button>
    ),
  },
];

export default function SubscriptionPage() {
  return (
    <>
      <PageHeader
        title="Manage Subscription"
        subtitle="Upgrade your plan or manage billing preferences."
        trailing={
          <div className="bg-bg-card border border-border py-2 px-4 rounded-xl text-[13px] text-text-muted">
            Remaining: <strong className="text-success">{subscriptionDaysRemaining} Days</strong>
          </div>
        }
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-6">
        {/* Current Plan Card */}
        <div className="bg-bg-card border border-accent rounded-2xl p-6 relative overflow-hidden bg-[rgba(99,102,241,0.05)]">
          <div className="absolute top-3 -right-[30px] bg-accent text-white py-1 px-[30px] text-[10px] font-bold uppercase rotate-45">
            Current Plan
          </div>
          <h3 className="mb-2">{currentPlan.name}</h3>
          <div className="text-[32px] font-semibold mb-5">
            {currentPlan.price}{' '}
            <span className="text-sm font-normal text-text-muted">{currentPlan.period}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <ul className="list-none flex flex-col gap-3">
              {currentPlan.features.slice(0, 2).map((f: PlanFeature, i: number) => (
                <li className="flex items-center gap-2.5 text-sm" key={i}>
                  <i className="ph-fill ph-check-circle text-success" /> {f.text}
                </li>
              ))}
            </ul>
            <ul className="list-none flex flex-col gap-3">
              {currentPlan.features.slice(2).map((f: PlanFeature, i: number) => (
                <li className="flex items-center gap-2.5 text-sm" key={i}>
                  <i className="ph-fill ph-check-circle text-success" /> {f.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 justify-center bg-accent text-white border-none py-2.5 px-5 rounded-[10px] text-sm font-medium cursor-pointer flex items-center gap-2 transition-all duration-200 shadow-[0_4px_12px_var(--color-accent-glow)] hover:bg-[#4f46e5] hover:-translate-y-px">
              Upgrade Plan
            </button>
            <button className="flex-1 justify-center bg-transparent border border-border text-text-main py-2.5 px-5 rounded-[10px] text-sm font-medium cursor-pointer flex items-center gap-2 transition-all duration-200 shadow-none hover:-translate-y-px">
              Cancel
            </button>
          </div>
        </div>

        {/* Enterprise Card */}
        <div className="bg-bg-sidebar border border-dashed border-border rounded-2xl p-6 flex flex-col justify-center items-center text-center gap-4">
          <div className="w-[60px] h-[60px] rounded-full bg-bg-hover flex items-center justify-center text-2xl">
            <i className="ph ph-crown" style={{ color: enterprisePlan.buttonColor }} />
          </div>
          <div>
            <h4 className="mb-1">{enterprisePlan.title}</h4>
            <p className="text-text-muted text-[13px]">
              {enterprisePlan.subtitle}
            </p>
          </div>
          <button
            className="w-full bg-accent text-white border-none py-2.5 px-5 rounded-[10px] text-sm font-medium cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-px"
            style={{
              background: enterprisePlan.buttonColor,
              boxShadow: `0 4px 12px rgba(245, 158, 11, 0.2)`,
            }}
          >
            {enterprisePlan.buttonText}
          </button>
        </div>
      </div>

      {/* Invoice History */}
      <div className="bg-bg-card border border-border rounded-2xl p-6 mt-6">
        <h3 className="text-base font-medium mb-5">
          Billing & Invoice History
        </h3>
        <div className="overflow-x-auto">
          <DataTable
            columns={invoiceColumns}
            data={invoices}
            keyExtractor={(inv) => inv.id}
          />
        </div>
      </div>
    </>
  );
}
