import PageHeader from '../../components/PageHeader';
import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import NoticeCard from '../../components/NoticeCard';
import { notices } from '../../data/dashboardData';
import type { MetricCard as MetricCardType } from '../../data/dashboardData';

const studentMetrics: MetricCardType[] = [
  {
    id: 'my-attendance',
    label: 'My Attendance',
    value: '92%',
    icon: 'ph-calendar-check',
    trend: { direction: 'up', text: '+2% from last month' },
  },
  {
    id: 'my-grades',
    label: 'Overall Grade',
    value: 'A-',
    icon: 'ph-graduation-cap',
    trend: { direction: 'up', text: 'Improving' },
  },
  {
    id: 'assignments',
    label: 'Pending Assignments',
    value: '4',
    icon: 'ph-clipboard-text',
    accentBorder: 'var(--danger)',
  },
];

interface StudentDashboardProps {
  isEmpty?: boolean;
}

export default function StudentDashboard({ isEmpty = false }: StudentDashboardProps) {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Student Dashboard" 
        subtitle="Track your academic progress and school announcements." 
        action={isEmpty ? undefined : { label: 'Download Report', icon: 'ph-file-arrow-down' }}
      />
      
      {isEmpty ? (
        <div className="p-12 flex flex-col items-center justify-center min-h-[440px] text-center bg-bg-card border border-border border-dashed rounded-3xl">
          <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-6">
            <i className="ph ph-mask-unhappy-bold text-5xl text-muted-foreground/60" />
          </div>
          <h2 className="text-2xl font-bold mb-3">No Academic Data Available</h2>
          <p className="text-muted-foreground max-w-md text-lg">
            You don't have any grades or attendance records in the current session. Please check with the registrar if you believe this is an error.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studentMetrics.map((metric) => (
              <MetricCard key={metric.id} data={metric} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Grade Performance</h3>
              <ChartPlaceholder title="GPA Performance Trend" minHeight={300} icon="ph-chart-line-up" />
            </div>
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Latest School Notices</h3>
              <div className="space-y-4">
                {notices.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
