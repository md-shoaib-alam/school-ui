import type { NoticeItem } from '../data/dashboardData';

interface NoticeCardProps {
  notice: NoticeItem;
}

export default function NoticeCard({ notice }: NoticeCardProps) {
  return (
    <div className="card notice-card">
      <div
        className="notice-icon"
        style={{ background: notice.iconBg, color: notice.iconColor }}
      >
        <i className={`ph ${notice.icon}`} />
      </div>
      <div>
        <h4 className="notice-title">{notice.title}</h4>
        <p className="notice-description">{notice.description}</p>
        <span className="notice-meta">
          Posted by {notice.postedBy} • {notice.timeAgo}
        </span>
      </div>
    </div>
  );
}
