import NoticeCard from '../../components/NoticeCard';
import PageHeader from '../../components/PageHeader';
import { adminNotices } from '../../data/adminData';
import type { NoticeItem } from '../../data/types';

export default function NoticeBoardPage() {
  return (
    <>
      <PageHeader
        title="Digital Notice Board"
        subtitle="Broadcast announcements to staff, students, and parents."
        action={{ label: 'Post Announcement', icon: 'ph-megaphone-simple' }}
      />

      <div className="flex flex-col gap-4">
        {adminNotices.map((notice: NoticeItem) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>
    </>
  );
}
