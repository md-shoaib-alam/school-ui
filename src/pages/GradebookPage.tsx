import MetricCard from '../components/MetricCard';
import PageHeader from '../components/PageHeader';
import { gradebookMetrics } from '../data/dashboardData';

export default function GradebookPage() {
  return (
    <>
      <PageHeader
        title="Digital Gradebook"
        subtitle="Track student performance metrics and generate reports."
      />

      <div className="metrics-grid">
        {gradebookMetrics.map((metric) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>
    </>
  );
}
