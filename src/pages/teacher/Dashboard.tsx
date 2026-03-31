import PageHeader from '../../components/PageHeader';
import MetricCard from '../../components/MetricCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import NoticeCard from '../../components/NoticeCard';
import { teacherNotices, teacherClasses, teacherMetrics } from '../../data/teacherData';
import type { ClassSchedule, NoticeItem } from '../../data/types';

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
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Today's Teaching Schedule</h3>
                  <button className="text-sm text-accent font-medium hover:underline">View Weekly</button>
                </div>
                <div className="space-y-4">
                  {teacherClasses.map((item: ClassSchedule) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-bg-sidebar/50 border border-border rounded-xl hover:border-accent/30 transition-colors">
                      <div className="bg-bg-card px-3 py-2 rounded-lg border border-white/5 text-center min-w-[80px]">
                        <span className="block text-[10px] uppercase text-text-muted font-bold">{item.type}</span>
                        <span className="block text-xs font-bold text-white">{item.time}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-0.5">{item.subject}</h4>
                        <p className="text-[11px] text-text-muted flex items-center gap-1.5">
                          <i className="ph ph-map-pin" /> {item.room}
                        </p>
                      </div>
                      <button className="p-2 aspect-square rounded-full border border-border hover:bg-white/5 text-text-muted">
                        <i className="ph ph-arrow-right" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-bg-card border border-border rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-6">Attendance Trends</h3>
                <ChartPlaceholder title="Monthly Student Engagement" minHeight={250} icon="ph-users" />
              </div>
            </div>

            <div className="bg-bg-card border border-border rounded-2xl p-6 self-start">
              <h3 className="text-xl font-semibold mb-6">Staff Notices</h3>
              <div className="space-y-4">
                {teacherNotices.map((notice: NoticeItem) => (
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
