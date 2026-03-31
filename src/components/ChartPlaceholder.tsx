interface ChartPlaceholderProps {
  title: string;
  icon?: string;
  label?: string;
  minHeight?: number;
}

export default function ChartPlaceholder({
  title,
  icon,
  label,
  minHeight = 350,
}: ChartPlaceholderProps) {
  return (
    <div className="card chart-card" style={{ minHeight }}>
      <h3 style={{ fontSize: 16, fontWeight: 500 }}>{title}</h3>
      <div className="chart-placeholder">
        {icon && (
          <i className={`ph ${icon}`} style={{ fontSize: 32, marginRight: 12 }} />
        )}
        {label || `[ ${title} Renders Here ]`}
      </div>
    </div>
  );
}
