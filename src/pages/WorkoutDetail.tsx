import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import TypeBadge from '../components/TypeBadge';
import { getWorkout, deleteWorkout, completeWorkout, updateWorkout } from '../api/workouts';
import type { Workout, WorkoutSet } from '../types';

interface GroupedExercise {
  exerciseId: number;
  name: string;
  muscle: string;
  sets: WorkoutSet[];
}

function groupByExercise(sets: WorkoutSet[]): GroupedExercise[] {
  const map = new Map<number, GroupedExercise>();
  for (const s of sets) {
    const id = s.exerciseId;
    if (!map.has(id)) {
      map.set(id, {
        exerciseId: id,
        name: s.exercise?.name || `Exercice #${id}`,
        muscle: s.exercise?.muscleGroup || '',
        sets: [],
      });
    }
    map.get(id)!.sets.push(s);
  }
  return Array.from(map.values());
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h${m.toString().padStart(2, '0')}`;
  return `${m} min`;
}

function computeVolume(sets: WorkoutSet[]): number {
  return sets.reduce((acc, s) => acc + (s.weight || 0) * (s.reps || 0), 0);
}

export default function WorkoutDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    if (!id) return;
    getWorkout(parseInt(id))
      .then(data => {
        setWorkout(data);
        setNotes(data.notes || '');
      })
      .catch(() => setError('Séance introuvable'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    if (!workout || !confirm('Supprimer cette séance ?')) return;
    try {
      await deleteWorkout(workout.id);
      navigate('/workouts');
    } catch {
      setError('Erreur lors de la suppression');
    }
  }

  async function handleComplete() {
    if (!workout) return;
    try {
      const updated = await completeWorkout(workout.id);
      setWorkout(updated);
    } catch {
      setError('Erreur lors de la complétion');
    }
  }

  async function handleSaveNotes() {
    if (!workout) return;
    setSavingNotes(true);
    try {
      const updated = await updateWorkout(workout.id, { notes });
      setWorkout(updated);
    } catch {
      setError('Erreur lors de la sauvegarde des notes');
    } finally {
      setSavingNotes(false);
    }
  }

  if (loading) {
    return (
      <Shell title="Chargement..." subtitle="">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement de la séance...</div>
      </Shell>
    );
  }

  if (error || !workout) {
    return (
      <Shell title="Erreur" subtitle="">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>
          {error || 'Séance introuvable'}
          <div style={{ marginTop: 16 }}>
            <button className="btn" onClick={() => navigate('/workouts')}>Retour aux séances</button>
          </div>
        </div>
      </Shell>
    );
  }

  const exercises = groupByExercise(workout.exercises || []);
  const totalSets = workout.exercises?.length || 0;
  const completedSets = workout.exercises?.filter(s => s.completed).length || 0;
  const totalVolume = computeVolume(workout.exercises || []);
  const isCompleted = workout.status === 'completed';

  return (
    <Shell
      title={workout.name || 'Séance sans nom'}
      subtitle={
        isCompleted
          ? `Terminée le ${new Date(workout.completedAt!).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`
          : 'Séance en cours'
      }
      action={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-danger" onClick={handleDelete}>
            <Icon name="trash" size={13} />
            Supprimer
          </button>
          {!isCompleted && (
            <button className="btn btn-primary" onClick={handleComplete}>
              <Icon name="check" size={14} stroke={2.4} />
              Terminer la séance
            </button>
          )}
        </div>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: exercises.length > 0 ? '1fr 320px' : '1fr', gap: 14, height: '100%' }}>
        <div style={{ overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <TypeBadge t={workout.type || 'strength'} />
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
              {exercises.length} exercice{exercises.length > 1 ? 's' : ''} · {totalSets} sets · {totalVolume.toLocaleString('fr-FR')} kg de volume
            </span>
            {workout.duration && (
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-2)' }}>
                <Icon name="clock" size={13} color="#22C55E" />
                <span className="mono">{formatDuration(workout.duration)}</span>
              </div>
            )}
          </div>

          {exercises.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
              Aucun exercice dans cette séance.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {exercises.map((ex, i) => (
                <div key={ex.exerciseId} className="card" style={{ padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 7,
                      background: 'var(--bg-3)', border: '1px solid var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 600, color: 'var(--text-2)',
                    }} className="mono">{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{ex.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-4)', marginTop: 2 }}>{ex.muscle}</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-3)' }}>
                      {ex.sets.filter(s => s.completed).length}/{ex.sets.length}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr 1fr 1fr 36px', gap: 8, fontSize: 10.5, color: 'var(--text-4)', padding: '0 6px 6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <span>Set</span><span>Reps</span><span>Poids</span><span>Volume</span><span></span>
                  </div>
                  {ex.sets.map((s) => (
                    <div key={s.id} style={{
                      display: 'grid', gridTemplateColumns: '36px 1fr 1fr 1fr 36px', gap: 8, alignItems: 'center',
                      padding: '7px 6px', borderRadius: 6,
                      background: s.completed ? 'rgba(34,197,94,0.04)' : 'transparent',
                    }}>
                      <span className="mono" style={{ color: 'var(--text-3)', fontSize: 12 }}>{s.setNumber}</span>
                      <span className="mono" style={{ fontSize: 12.5 }}>{s.reps ?? '—'}</span>
                      <span className="mono" style={{ fontSize: 12.5 }}>
                        {s.weight ? `${s.weight} kg` : '— bw'}
                      </span>
                      <span className="mono" style={{ fontSize: 12.5, color: 'var(--text-2)' }}>
                        {(s.reps && s.weight) ? `${(s.reps * s.weight).toFixed(0)} kg` : '—'}
                      </span>
                      <span style={{
                        width: 22, height: 22, borderRadius: 6,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: s.completed ? '#22C55E' : 'var(--bg-3)',
                        border: s.completed ? 'none' : '1px solid var(--border)',
                        color: s.completed ? '#052e16' : 'var(--text-4)',
                      }}>
                        {s.completed && <Icon name="check" size={12} stroke={3} />}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {exercises.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>Résumé de la séance</div>
              {[
                { l: 'Sets terminés', v: `${completedSets}`, t: `/ ${totalSets}`, i: 'check', c: '#22C55E' },
                { l: 'Volume soulevé', v: totalVolume.toLocaleString('fr-FR'), t: 'kg', i: 'dumbbell', c: '#3B82F6' },
                ...(workout.duration ? [{ l: 'Durée', v: formatDuration(workout.duration), t: '', i: 'clock', c: 'var(--text-3)' }] : []),
              ].map(r => (
                <div key={r.l} style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <Icon name={r.i} size={13} color={r.c} />
                  <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--text-3)' }}>{r.l}</span>
                  <span style={{ marginLeft: 'auto' }} className="mono">
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{r.v}</span>
                    {r.t && <span style={{ fontSize: 10.5, color: 'var(--text-4)', marginLeft: 3 }}>{r.t}</span>}
                  </span>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>Notes de séance</div>
                <button className="btn" style={{ fontSize: 11, padding: '4px 10px' }} onClick={handleSaveNotes} disabled={savingNotes}>
                  {savingNotes ? '...' : 'Sauver'}
                </button>
              </div>
              <textarea
                className="input"
                style={{ flex: 1, minHeight: 80, fontSize: 12.5, lineHeight: 1.45 }}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Ajouter des notes..."
              />
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
