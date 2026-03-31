import DataTable from '../components/DataTable';
import PageHeader from '../components/PageHeader';
import {
  currentPlan,
  enterprisePlan,
  subscriptionDaysRemaining,
  invoices,
} from '../data/dashboardData';
import type { InvoiceRecord } from '../data/dashboardData';

const invoiceColumns = [
  {
    key: 'date',
    header: 'Invoice Date',
    render: (inv: InvoiceRecord) => inv.date,
  },
  {
    key: 'invoiceId',
    header: 'ID Number',
    render: (inv: InvoiceRecord) => <span className="invoice-id">{inv.invoiceId}</span>,
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (inv: InvoiceRecord) => <span className="invoice-amount">{inv.amount}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (inv: InvoiceRecord) => (
      <span className={`status-badge ${inv.status.toLowerCase()}`}>{inv.status}</span>
    ),
  },
  {
    key: 'action',
    header: 'Action',
    align: 'right' as const,
    render: () => (
      <button className="download-btn">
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
          <div className="remaining-badge">
            Remaining: <strong>{subscriptionDaysRemaining} Days</strong>
          </div>
        }
      />

      <div className="metrics-grid">
        {/* Current Plan Card */}
        <div className="card plan-card current">
          <div className="plan-ribbon">Current Plan</div>
          <h3 style={{ marginBottom: 8 }}>{currentPlan.name}</h3>
          <div className="plan-price">
            {currentPlan.price}{' '}
            <span className="period">{currentPlan.period}</span>
          </div>

          <div className="plan-features">
            <ul className="feature-list">
              {currentPlan.features.slice(0, 2).map((f, i) => (
                <li className="feature-item" key={i}>
                  <i className="ph-fill ph-check-circle" /> {f.text}
                </li>
              ))}
            </ul>
            <ul className="feature-list">
              {currentPlan.features.slice(2).map((f, i) => (
                <li className="feature-item" key={i}>
                  <i className="ph-fill ph-check-circle" /> {f.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="plan-actions">
            <button className="primary-btn">Upgrade Plan</button>
            <button className="primary-btn outline-btn">Cancel</button>
          </div>
        </div>

        {/* Enterprise Card */}
        <div className="card enterprise-card">
          <div className="enterprise-icon">
            <i className="ph ph-crown" style={{ color: enterprisePlan.buttonColor }} />
          </div>
          <div>
            <h4 style={{ marginBottom: 4 }}>{enterprisePlan.title}</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              {enterprisePlan.subtitle}
            </p>
          </div>
          <button
            className="primary-btn"
            style={{
              background: enterprisePlan.buttonColor,
              boxShadow: `0 4px 12px rgba(245, 158, 11, 0.2)`,
              width: '100%',
            }}
          >
            {enterprisePlan.buttonText}
          </button>
        </div>
      </div>

      {/* Invoice History */}
      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 20 }}>
          Billing & Invoice History
        </h3>
        <div style={{ overflowX: 'auto' }}>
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
