import type { MetricCard as MetricCardType } from '../data/dashboardData';

interface MetricCardProps {
  data: MetricCardType;
}

export default function MetricCard({ data }: MetricCardProps) {
  return (
    <div
      className="bg-bg-card border border-border rounded-2xl p-6 transition-transform duration-200 hover:border-[#444]"
      style={data.accentBorder ? { borderLeft: `4px solid ${data.accentBorder}` } : undefined}
    >
      <div className="flex justify-between items-center mb-4 text-text-muted text-sm">
        <span>{data.label}</span>
        {data.icon && (
          <div className="w-10 h-10 rounded-[10px] bg-white/5 flex items-center justify-center text-xl text-text-main">
            <i className={`ph ${data.icon}`} />
          </div>
        )}
      </div>
      <div className="text-[32px] font-semibold tracking-tight mb-2">{data.value}</div>
      {data.trend && (
        <div className={`text-[13px] font-medium flex items-center gap-1 ${data.trend.direction === 'up' ? 'text-success' : 'text-danger'}`}>
          <i
            className={`ph-bold ${
              data.trend.direction === 'up' ? 'ph-trend-up' : 'ph-trend-down'
            }`}
          />
          {data.trend.text}
        </div>
      )}
    </div>
  );
}
