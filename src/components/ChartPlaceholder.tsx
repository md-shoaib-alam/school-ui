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
    <div className="bg-bg-card border border-border rounded-2xl p-6 col-span-full flex flex-col" style={{ minHeight }}>
      <h3 className="text-base font-medium">{title}</h3>
      <div className="flex-1 mt-4 border border-dashed border-border rounded-xl flex items-center justify-center text-text-muted text-sm bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]">
        {icon && (
          <i className={`ph ${icon} text-[32px] mr-3`} />
        )}
        {label || `[ ${title} Renders Here ]`}
      </div>
    </div>
  );
}
