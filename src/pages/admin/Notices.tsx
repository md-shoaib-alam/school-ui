import NoticeCard from '../../components/NoticeCard';
import PageHeader from '../../components/PageHeader';
import { notices } from '../../data/dashboardData';

export default function NoticeBoardPage() {
  return (
    <>
      <PageHeader
        title="Digital Notice Board"
        subtitle="Broadcast announcements to staff, students, and parents."
        action={{ label: 'Post Announcement', icon: 'ph-megaphone-simple' }}
      />

      <div className="flex flex-col gap-4">
        {notices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>
    </>
  );
}
