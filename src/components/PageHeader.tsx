interface PageHeaderProps {
  title: string;
  subtitle: string;
  action?: {
    label: string;
    icon: string;
    onClick?: () => void;
  };
  trailing?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, action, trailing }: PageHeaderProps) {
  return (
    <div className="page-title-row">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      {trailing}
      {action && (
        <button className="primary-btn" onClick={action.onClick}>
          <i className={`ph ${action.icon}`} />
          {action.label}
        </button>
      )}
    </div>
  );
}
