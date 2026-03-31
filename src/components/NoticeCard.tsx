import type { NoticeItem } from '../data/dashboardData';

interface NoticeCardProps {
  notice: NoticeItem;
}

export default function NoticeCard({ notice }: NoticeCardProps) {
  return (
    <div className="bg-bg-card border border-border rounded-2xl p-6 flex gap-5 items-start">
      <div
        className="p-3 rounded-xl text-2xl shrink-0"
        style={{ background: notice.iconBg, color: notice.iconColor }}
      >
        <i className={`ph ${notice.icon}`} />
      </div>
      <div>
        <h4 className="mb-1">{notice.title}</h4>
        <p className="text-text-muted text-sm mb-2">{notice.description}</p>
        <span className="text-xs text-[#555]">
          Posted by {notice.postedBy} • {notice.timeAgo}
        </span>
      </div>
    </div>
  );
}
