import MetricCard from '../../components/MetricCard';
import PageHeader from '../../components/PageHeader';
import { gradebookMetrics } from '../../data/dashboardData';

export default function GradebookPage() {
  return (
    <>
      <PageHeader
        title="Digital Gradebook"
        subtitle="Track student performance metrics and generate reports."
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-6">
        {gradebookMetrics.map((metric) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>
    </>
  );
}
