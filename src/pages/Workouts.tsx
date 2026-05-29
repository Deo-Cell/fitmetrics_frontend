import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import TypeBadge, { WORKOUT_TYPES } from '../components/TypeBadge';
import { getWorkouts } from '../api/workouts';
import type { Workout } from '../types';

const TYPE_FILTERS = [
  { key: null as string | null, label: 'Toutes' },
  { key: 'strength', label: 'Musculation' },
  { key: 'cardio', label: 'Cardio' },
  { key: 'hiit', label: 'HIIT' },
  { key: 'bodyweight', label: 'Poids du corps' },
  { key: 'stretching', label: 'Étirements' },
];

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getWorkouts(activeFilter ? { type: activeFilter } : {})
      .then(setWorkouts)
      .catch(() => setWorkouts([]))
      .finally(() => setLoading(false));
  }, [activeFilter]);

  return (
    <Shell
      title="Mes séances"
      subtitle={`${workouts.length} séance${workouts.length > 1 ? 's' : ''} tracée${workouts.length > 1 ? 's' : ''}`}
      action={
        <Link to="/workouts/new" className="btn btn-primary">
          <Icon name="plus" size={14} stroke={2.2} />
          Nouvelle séance
        </Link>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {TYPE_FILTERS.map(f => (
          <button
            key={f.key || 'all'}
            className="btn"
            onClick={() => setActiveFilter(f.key)}
            style={{
              padding: '7px 11px', fontSize: 12,
              background: activeFilter === f.key ? 'var(--green-soft)' : 'var(--card-2)',
              borderColor: activeFilter === f.key ? 'rgba(34,197,94,0.30)' : 'var(--border)',
              color: activeFilter === f.key ? '#86EFAC' : 'var(--text-2)',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement...</div>
      ) : workouts.length === 0 ? (
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
          Aucune séance trouvée. <Link to="/workouts/new" style={{ color: '#22C55E' }}>Crée ta première séance</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, alignContent: 'start' }}>
          {workouts.map(w => {
            const type = w.type || 'strength';
            const typeInfo = WORKOUT_TYPES[type] || WORKOUT_TYPES.strength;
            return (
              <Link key={w.id} to={`/workouts/${w.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ padding: 18, position: 'relative', overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
                    background: typeInfo.color, opacity: 0.7,
                  }} />
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 10,
                      background: `color-mix(in srgb, ${typeInfo.color} 14%, transparent)`,
                      color: typeInfo.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto',
                    }}>
                      <Icon name={type === 'cardio' ? 'heart' : type === 'hiit' ? 'bolt' : type === 'stretching' ? 'moon' : 'dumbbell'} size={20} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {w.name || 'Séance sans nom'}
                        </div>
                        {w.completedAt
                          ? <span className="badge badge-done"><Icon name="check" size={10} stroke={3} />Terminée</span>
                          : <span className="badge badge-progress"><span className="dot" />En cours</span>}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                        <TypeBadge t={type} />
                        <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
                          {new Date(w.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: 18, marginTop: 12,
                        paddingTop: 12, borderTop: '1px solid var(--border-soft)',
                      }}>
                        <span style={{ marginLeft: 'auto', fontSize: 11.5, color: 'var(--text-3)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                          Détails <Icon name="chevron" size={11} stroke={2} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Shell>
  );
}
