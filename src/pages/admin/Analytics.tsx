import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import PageHeader from '../../components/PageHeader';
import { analyticsMetrics } from '../../data/adminData';
import type { MetricCard as MetricCardType } from '../../data/types';

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="School Analytics"
        subtitle="Visualizing school performance and demographic data."
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-6">
        {analyticsMetrics.map((metric: MetricCardType) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <ChartPlaceholder title="Advanced Data Visualization" />
    </>
  );
}
