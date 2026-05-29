interface LogoProps {
  size?: number;
}

export default function Logo({ size = 22 }: LogoProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="14" width="4" height="7" rx="1.2" fill="#22C55E" />
        <rect x="10" y="9" width="4" height="12" rx="1.2" fill="#22C55E" opacity="0.7" />
        <rect x="17" y="4" width="4" height="17" rx="1.2" fill="#22C55E" opacity="0.45" />
      </svg>
      <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>
        Fit<span style={{ color: '#22C55E' }}>Metrics</span>
      </span>
    </div>
  );
}
