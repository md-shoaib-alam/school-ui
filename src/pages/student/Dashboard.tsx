import PageHeader from '../../components/PageHeader';
import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import NoticeCard from '../../components/NoticeCard';
import { studentNotices, studentCourses, studentMetrics } from '../../data/studentData';
import type { CourseRecord, NoticeItem } from '../../data/types';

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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Enrolled Courses</h3>
                  <button className="text-sm text-accent font-medium hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {studentCourses.map((course: CourseRecord) => (
                    <div key={course.id} className="p-4 bg-bg-sidebar/50 border border-border rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-white mb-1">{course.name}</h4>
                          <p className="text-xs text-text-muted">Instructor: {course.instructor}</p>
                        </div>
                        <div className="bg-bg-card px-3 py-1 rounded-lg border border-white/5 text-accent font-bold text-sm">
                          {course.grade}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${course.progress}%` }} />
                        </div>
                        <span className="text-[11px] font-semibold text-white">{course.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-bg-card border border-border rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-6">Grade Performance</h3>
                <ChartPlaceholder title="GPA Performance Trend" minHeight={250} icon="ph-chart-line-up" />
              </div>
            </div>

            <div className="bg-bg-card border border-border rounded-2xl p-6 self-start">
              <h3 className="text-xl font-semibold mb-6">Latest Notices</h3>
              <div className="space-y-4">
                {studentNotices.map((notice: NoticeItem) => (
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
