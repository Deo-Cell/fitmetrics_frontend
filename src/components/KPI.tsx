/* eslint-disable react-refresh/only-export-components */
import Icon from './Icon';

export function sparkline(values: number[], w = 200, h = 32, pad = 2) {
  const min = Math.min(...values), max = Math.max(...values);
  const range = (max - min) || 1;
  const step = (w - pad * 2) / (values.length - 1);
  const pts = values.map((v, i) => [pad + i * step, h - pad - ((v - min) / range) * (h - pad * 2)]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = line + ` L${pts[pts.length - 1][0]} ${h} L${pts[0][0]} ${h} Z`;
  return { line, area, pts };
}

interface TrendData {
  line: string;
  area: string;
}

interface KPIProps {
  label: string;
  value: string;
  unit?: string;
  delta?: number | null;
  icon: string;
  color?: string;
  sub?: string;
  trend?: TrendData;
}

export default function KPI({ label, value, unit, delta, icon, color = 'var(--green)', sub, trend }: KPIProps) {
  const gradientId = `g-${label.replace(/\s/g, '')}`;
  return (
    <div className="card" style={{ padding: 18, position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>{label}</div>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `color-mix(in srgb, ${color} 14%, transparent)`,
          color,
        }}>
          <Icon name={icon} size={15} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
        <span className="mono" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em' }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{unit}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11.5 }}>
        {delta != null && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 2,
            color: delta >= 0 ? '#6EE7B7' : '#FCA5A5',
          }}>
            <Icon name={delta >= 0 ? 'arrowUp' : 'arrowDown'} size={11} stroke={2} />
            {delta >= 0 ? '+' : ''}{delta}%
          </span>
        )}
        {sub && <span style={{ color: 'var(--text-4)' }}>{sub}</span>}
      </div>
      {trend && (
        <svg width="100%" height="32" viewBox="0 0 200 32" preserveAspectRatio="none" style={{ marginTop: 10, display: 'block' }}>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.35" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={trend.area} fill={`url(#${gradientId})`} />
          <path d={trend.line} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
