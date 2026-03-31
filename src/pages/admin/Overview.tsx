import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import PageHeader from '../../components/PageHeader';
import { adminMetrics } from '../../data/adminData';
import type { MetricCard as MetricCardType } from '../../data/types';

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Welcome back, Sarah"
        subtitle="Here's what's happening at your school today."
        action={{ label: 'New Report', icon: 'ph-plus' }}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-6">
        {adminMetrics.map((metric: MetricCardType) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <ChartPlaceholder
        title="Revenue & Expense Overview"
        icon="ph-chart-line"
        label="[ Interactive Financial Chart Renders Here ]"
      />
    </>
  );
}
