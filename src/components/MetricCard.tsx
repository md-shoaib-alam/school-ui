import type { MetricCard as MetricCardType } from '../data/dashboardData';

interface MetricCardProps {
  data: MetricCardType;
}

export default function MetricCard({ data }: MetricCardProps) {
  return (
    <div
      className="card"
      style={data.accentBorder ? { borderLeft: `4px solid ${data.accentBorder}` } : undefined}
    >
      <div className="card-header">
        <span>{data.label}</span>
        {data.icon && (
          <div className="card-icon">
            <i className={`ph ${data.icon}`} />
          </div>
        )}
      </div>
      <div className="card-value">{data.value}</div>
      {data.trend && (
        <div className={`trend ${data.trend.direction}`}>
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
