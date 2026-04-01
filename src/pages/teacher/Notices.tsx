import PageHeader from '../../components/PageHeader';
import NoticeCard from '../../components/NoticeCard';
import { teacherNotices } from '../../data/teacherData';
import type { NoticeItem } from '../../data/types';

export default function TeacherNotices() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Faculty Notice Board" 
        subtitle="Stay updated with Departmental and Institutional announcements."
        action={{ label: 'Draft Notice', icon: 'ph-note-pencil' }}
      />

      <div className="flex gap-4 mb-8">
        {['All Notices', 'Department', 'Exams', 'Administrative'].map((filter, i) => (
          <button key={i} className={`px-5 py-2.5 rounded-2xl text-[13px] font-bold transition-all border ${
            i === 0 ? 'bg-accent text-white border-accent' : 'bg-bg-card border-border text-text-muted hover:border-accent/40'
          }`}>
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teacherNotices.map((notice: NoticeItem) => (
          <div key={notice.id} className="relative group">
            <NoticeCard notice={notice} />
            <button className="absolute top-4 right-4 p-2 bg-white/5 border border-white/10 rounded-lg text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
              <i className="ph ph-dots-three-outline" />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-accent/10 border border-accent/20 rounded-3xl p-8 mt-12 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent">
            <i className="ph ph-info text-3xl" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-1">Upcoming Faculty Meeting</h4>
            <p className="text-sm text-text-muted">Mandatory session on digitalization of assessments. Venue: Main Seminar Hall.</p>
          </div>
        </div>
        <button className="bg-accent text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-accent/20 hover:scale-105 transition-transform">
          Register Attendance
        </button>
      </div>
    </div>
  );
}
