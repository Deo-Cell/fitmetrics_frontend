/* eslint-disable react-refresh/only-export-components */
interface WorkoutTypeConfig {
  label: string;
  cls: string;
  color: string;
}

export const WORKOUT_TYPES: Record<string, WorkoutTypeConfig> = {
  strength: { label: 'Musculation', cls: 'badge-strength', color: '#FCA5A5' },
  cardio: { label: 'Cardio', cls: 'badge-cardio', color: '#93C5FD' },
  hiit: { label: 'HIIT', cls: 'badge-hiit', color: '#FDBA74' },
  stretch: { label: 'Étirements', cls: 'badge-stretch', color: '#A78BFA' },
  body: { label: 'Poids du corps', cls: 'badge-body', color: '#6EE7B7' },
};

interface TypeBadgeProps {
  t: string;
}

export default function TypeBadge({ t }: TypeBadgeProps) {
  const cfg = WORKOUT_TYPES[t] || WORKOUT_TYPES.strength;
  return <span className={`badge ${cfg.cls}`}><span className="dot" />{cfg.label}</span>;
}
