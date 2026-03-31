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
    <div className="flex justify-between items-end mb-8">
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight mb-2">{title}</h1>
        <p className="text-text-muted text-sm">{subtitle}</p>
      </div>
      {trailing}
      {action && (
        <button
          className="bg-accent text-white border-none px-5 py-2.5 rounded-[10px] text-sm font-medium cursor-pointer flex items-center gap-2 transition-all duration-200 shadow-[0_4px_12px_var(--color-accent-glow)] hover:bg-[#4f46e5] hover:-translate-y-px"
          onClick={action.onClick}
        >
          <i className={`ph ${action.icon}`} />
          {action.label}
        </button>
      )}
    </div>
  );
}
