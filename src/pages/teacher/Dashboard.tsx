import PageHeader from '../../components/PageHeader';
import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import NoticeCard from '../../components/NoticeCard';
import { notices } from '../../data/dashboardData';
import type { MetricCard as MetricCardType } from '../../data/dashboardData';

const teacherMetrics: MetricCardType[] = [
  {
    id: 'active-classes',
    label: 'Active Classes',
    value: '6',
    icon: 'ph-chalkboard-teacher',
  },
  {
    id: 'total-students-managed',
    label: 'Total Students',
    value: '224',
    icon: 'ph-student',
  },
  {
    id: 'exam-results-pending',
    label: 'Exams to Grade',
    value: '42',
    icon: 'ph-files',
    accentBorder: 'var(--danger)',
  },
];

interface TeacherDashboardProps {
  isEmpty?: boolean;
}

export default function TeacherDashboard({ isEmpty = false }: TeacherDashboardProps) {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Faculty Hub" 
        subtitle="Manage your classes, student performance and announcements." 
        action={isEmpty ? undefined : { label: 'New Announcement', icon: 'ph-plus' }}
      />

      {isEmpty ? (
        <div className="p-12 flex flex-col items-center justify-center min-h-[440px] text-center bg-bg-card border border-border border-dashed rounded-3xl">
          <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-6">
            <i className="ph ph-mask-happy-bold text-5xl text-muted-foreground/60" />
          </div>
          <h2 className="text-2xl font-bold mb-3">No Teaching Duty Assigned</h2>
          <p className="text-muted-foreground max-w-md text-lg">
            You currently have no active classes or students assigned. Please contact the department head for your session schedule.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teacherMetrics.map((metric) => (
              <MetricCard key={metric.id} data={metric} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Class Attendance Performance</h3>
              <ChartPlaceholder title="Monthly Attendance Overview" minHeight={350} icon="ph-users" />
            </div>
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Staff Announcements</h3>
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
