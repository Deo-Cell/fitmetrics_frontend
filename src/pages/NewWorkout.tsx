import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import { getExercises } from '../api/exercises';
import { createWorkout } from '../api/workouts';
import type { Exercise } from '../types';

interface SetInput {
  reps: string;
  weight: string;
}

interface ExerciseEntry {
  exerciseId: number;
  name: string;
  sets: SetInput[];
}

const TYPES = [
  { value: 'strength', label: 'Musculation', icon: 'dumbbell', color: '#EF4444' },
  { value: 'cardio', label: 'Cardio', icon: 'heart', color: '#3B82F6' },
  { value: 'mixed', label: 'Mixte', icon: 'bolt', color: '#F97316' },
];

export default function NewWorkout() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [type, setType] = useState('strength');
  const [exercises, setExercises] = useState<ExerciseEntry[]>([]);
  const [availableExercises, setAvailableExercises] = useState<Exercise[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getExercises().then(setAvailableExercises).catch(() => {});
  }, []);

  function addExercise(ex: Exercise) {
    setExercises(prev => [...prev, {
      exerciseId: ex.id,
      name: ex.name,
      sets: [{ reps: '', weight: '' }],
    }]);
    setShowPicker(false);
    setSearch('');
  }

  function removeExercise(index: number) {
    setExercises(prev => prev.filter((_, i) => i !== index));
  }

  function addSet(exIndex: number) {
    setExercises(prev => prev.map((ex, i) =>
      i === exIndex ? { ...ex, sets: [...ex.sets, { reps: '', weight: '' }] } : ex
    ));
  }

  function removeSet(exIndex: number, setIndex: number) {
    setExercises(prev => prev.map((ex, i) =>
      i === exIndex ? { ...ex, sets: ex.sets.filter((_, si) => si !== setIndex) } : ex
    ));
  }

  function updateSet(exIndex: number, setIndex: number, field: keyof SetInput, value: string) {
    setExercises(prev => prev.map((ex, i) =>
      i === exIndex ? {
        ...ex,
        sets: ex.sets.map((s, si) => si === setIndex ? { ...s, [field]: value } : s),
      } : ex
    ));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Donne un nom à ta séance');
      return;
    }
    if (exercises.length === 0) {
      setError('Ajoute au moins un exercice');
      return;
    }

    setSaving(true);
    setError('');

    const payload = {
      name: name.trim(),
      type,
      exercises: exercises.map(ex => ({
        exerciseId: ex.exerciseId,
        type,
        sets: ex.sets
          .filter(s => s.reps)
          .map(s => ({
            reps: parseInt(s.reps) || 0,
            weight: parseFloat(s.weight) || 0,
          })),
      })),
    };

    try {
      const workout = await createWorkout(payload);
      navigate(`/workouts/${workout.id}`);
    } catch {
      setError('Erreur lors de la création');
    } finally {
      setSaving(false);
    }
  }

  const filteredExercises = availableExercises.filter(ex =>
    ex.name.toLowerCase().includes(search.toLowerCase()) ||
    (ex.muscleGroup || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Shell
      title="Nouvelle séance"
      subtitle="Configure ta séance puis ajoute tes exercices."
      action={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={() => navigate('/workouts')}>
            Annuler
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            <Icon name="check" size={14} stroke={2.4} />
            {saving ? 'Création...' : 'Créer la séance'}
          </button>
        </div>
      }
    >
      {error && (
        <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5', fontSize: 12.5 }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 14 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Config card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-4)', marginBottom: 12 }}>Configuration</div>
            <div style={{ marginBottom: 16 }}>
              <label className="label">Nom de la séance</label>
              <input
                className="input"
                placeholder="Ex: Push Day, Leg Day, Cardio matin..."
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Type</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {TYPES.map(t => (
                  <div
                    key={t.value}
                    onClick={() => setType(t.value)}
                    style={{
                      flex: 1, padding: 12, borderRadius: 10, cursor: 'pointer', textAlign: 'center',
                      background: type === t.value ? 'var(--green-soft)' : 'var(--bg-2)',
                      border: type === t.value ? '1px solid rgba(34,197,94,0.30)' : '1px solid var(--border)',
                    }}
                  >
                    <Icon name={t.icon} size={16} color={type === t.value ? '#86EFAC' : 'var(--text-3)'} />
                    <div style={{ fontSize: 12, fontWeight: 600, marginTop: 6, color: type === t.value ? '#86EFAC' : 'var(--text-2)' }}>{t.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exercises list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {exercises.map((ex, exIdx) => (
              <div key={exIdx} className="card" style={{ padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 7,
                    background: 'var(--bg-3)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 600, color: 'var(--text-2)',
                  }} className="mono">{exIdx + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{ex.name}</div>
                  </div>
                  <button
                    className="btn btn-danger"
                    style={{ padding: '5px 8px', fontSize: 11 }}
                    onClick={() => removeExercise(exIdx)}
                  >
                    <Icon name="trash" size={12} />
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr 1fr 36px', gap: 8, fontSize: 10.5, color: 'var(--text-4)', padding: '0 6px 6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <span>Set</span><span>Reps</span><span>Poids (kg)</span><span></span>
                </div>
                {ex.sets.map((s, sIdx) => (
                  <div key={sIdx} style={{ display: 'grid', gridTemplateColumns: '36px 1fr 1fr 36px', gap: 8, alignItems: 'center', padding: '4px 6px' }}>
                    <span className="mono" style={{ color: 'var(--text-3)', fontSize: 12 }}>{sIdx + 1}</span>
                    <input
                      className="input"
                      style={{ padding: '8px 10px', fontSize: 12.5 }}
                      type="number"
                      placeholder="12"
                      value={s.reps}
                      onChange={e => updateSet(exIdx, sIdx, 'reps', e.target.value)}
                    />
                    <input
                      className="input"
                      style={{ padding: '8px 10px', fontSize: 12.5 }}
                      type="number"
                      placeholder="0"
                      value={s.weight}
                      onChange={e => updateSet(exIdx, sIdx, 'weight', e.target.value)}
                    />
                    <button
                      style={{
                        width: 22, height: 22, borderRadius: 6, border: '1px solid var(--border)',
                        background: 'var(--bg-3)', color: 'var(--text-4)', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}
                      onClick={() => removeSet(exIdx, sIdx)}
                    >
                      <Icon name="x" size={10} />
                    </button>
                  </div>
                ))}
                <button
                  className="btn"
                  style={{ marginTop: 8, padding: '6px 10px', fontSize: 11, width: '100%', justifyContent: 'center' }}
                  onClick={() => addSet(exIdx)}
                >
                  <Icon name="plus" size={11} stroke={2} />
                  Ajouter une série
                </button>
              </div>
            ))}

            <button
              className="btn"
              style={{ padding: 14, justifyContent: 'center' }}
              onClick={() => setShowPicker(true)}
            >
              <Icon name="plus" size={13} stroke={2.2} />
              Ajouter un exercice
            </button>
          </div>
        </div>

        {/* Right panel - summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>Aperçu</div>
            {[
              { l: 'Exercices', v: String(exercises.length), i: 'dumbbell', c: '#22C55E' },
              { l: 'Sets totaux', v: String(exercises.reduce((a, e) => a + e.sets.length, 0)), i: 'check', c: '#3B82F6' },
              { l: 'Volume estimé', v: `${exercises.reduce((a, e) => a + e.sets.reduce((sa, s) => sa + (parseInt(s.reps) || 0) * (parseFloat(s.weight) || 0), 0), 0).toLocaleString('fr-FR')} kg`, i: 'chart', c: '#F97316' },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-soft)' }}>
                <Icon name={r.i} size={13} color={r.c} />
                <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--text-3)' }}>{r.l}</span>
                <span style={{ marginLeft: 'auto' }} className="mono">
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{r.v}</span>
                </span>
              </div>
            ))}
          </div>

          {exercises.length === 0 && (
            <div className="card" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{ color: 'var(--text-4)', fontSize: 12, lineHeight: 1.5 }}>
                Ajoute des exercices pour visualiser ta séance ici.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exercise picker modal */}
      {showPicker && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
          }}
          onClick={() => setShowPicker(false)}
        >
          <div
            className="card"
            style={{ width: 480, maxHeight: '70vh', display: 'flex', flexDirection: 'column', padding: 0 }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Choisir un exercice</div>
              <input
                className="input"
                placeholder="Rechercher par nom ou muscle..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <div style={{ overflow: 'auto', padding: '8px 12px', flex: 1 }}>
              {filteredExercises.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-4)', fontSize: 12.5 }}>
                  Aucun exercice trouvé
                </div>
              ) : (
                filteredExercises.map(ex => (
                  <div
                    key={ex.id}
                    onClick={() => addExercise(ex)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
                      transition: 'background .1s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-3)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: 'var(--green-soft)', color: '#86EFAC',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon name="dumbbell" size={14} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{ex.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-4)', marginTop: 2 }}>
                        {ex.muscleGroup} · {ex.equipment} · {ex.difficulty}
                      </div>
                    </div>
                    <Icon name="plus" size={13} color="var(--text-4)" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
