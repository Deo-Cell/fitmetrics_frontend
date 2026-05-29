import { useState, useEffect, useCallback, type FormEvent } from 'react';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import { getExercises, createExercise } from '../api/exercises';
import type { Exercise } from '../types';
import { getExerciseImage } from '../utils/exerciseImages';

const MUSCLE_FILTERS = ['Tous', 'chest', 'back', 'legs', 'shoulders', 'arms', 'abs', 'full_body'];
const DIFFICULTY_FILTERS = ['Tous', 'beginner', 'intermediate', 'advanced'];

const MUSCLE_LABELS: Record<string, string> = {
  chest: 'Pectoraux', back: 'Dos', legs: 'Jambes', shoulders: 'Épaules', arms: 'Bras', abs: 'Abdos', full_body: 'Full body',
};
const DIFF_LABELS: Record<string, string> = { beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé' };
const EQUIP_LABELS: Record<string, string> = { barbell: 'Barre', dumbbell: 'Haltères', machine: 'Machine', cable: 'Poulie', bodyweight: 'Poids du corps', kettlebell: 'Kettlebell', none: 'Aucun' };
const CAT_LABELS: Record<string, string> = { strength: 'Musculation', cardio: 'Cardio', hiit: 'HIIT', bodyweight: 'Poids du corps', stretching: 'Étirements' };

export default function Exercises() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [muscleFilter, setMuscleFilter] = useState('Tous');
  const [difficultyFilter, setDifficultyFilter] = useState('Tous');
  const [showCreate, setShowCreate] = useState(false);

  // Create form state
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('strength');
  const [newMuscle, setNewMuscle] = useState('chest');
  const [newEquipment, setNewEquipment] = useState('barbell');
  const [newDifficulty, setNewDifficulty] = useState('beginner');
  const [newDesc, setNewDesc] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  const loadExercises = useCallback(() => {
    const params: { muscle?: string; difficulty?: string } = {};
    if (muscleFilter !== 'Tous') params.muscle = muscleFilter;
    if (difficultyFilter !== 'Tous') params.difficulty = difficultyFilter;

    setLoading(true);
    getExercises(params)
      .then(setExercises)
      .catch(() => setExercises([]))
      .finally(() => setLoading(false));
  }, [muscleFilter, difficultyFilter]);

  useEffect(() => { loadExercises(); }, [loadExercises]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim()) { setCreateError('Le nom est requis'); return; }
    setCreating(true);
    setCreateError('');
    try {
      await createExercise({
        name: newName.trim(),
        category: newCategory,
        muscleGroup: newMuscle,
        equipment: newEquipment,
        difficulty: newDifficulty,
        description: newDesc.trim() || undefined,
      });
      setShowCreate(false);
      setNewName(''); setNewDesc('');
      loadExercises();
    } catch {
      setCreateError('Erreur lors de la création');
    } finally {
      setCreating(false);
    }
  }

  const filtered = exercises.filter(ex =>
    !search || ex.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Shell
      title="Catalogue d'exercices"
      subtitle={`${filtered.length} exercice${filtered.length > 1 ? 's' : ''} disponible${filtered.length > 1 ? 's' : ''}`}
      action={
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <Icon name="plus" size={14} stroke={2.2} />
          Créer un exercice
        </button>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 14, height: '100%' }}>
        <div className="card" style={{ padding: 16, overflow: 'auto' }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>Filtres</div>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-4)', marginBottom: 8 }}>Groupe musculaire</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {MUSCLE_FILTERS.map(m => {
                const active = muscleFilter === m;
                return (
                  <div key={m} onClick={() => setMuscleFilter(m)} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <span style={{
                      width: 14, height: 14, borderRadius: 4,
                      border: '1px solid var(--border-strong)',
                      background: active ? '#22C55E' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#052e16',
                    }}>{active && <Icon name="check" size={10} stroke={3.5} />}</span>
                    <span style={{ fontSize: 12, color: active ? 'var(--text)' : 'var(--text-2)' }}>
                      {MUSCLE_LABELS[m] || m}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-4)', marginBottom: 8 }}>Difficulté</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {DIFFICULTY_FILTERS.map(d => {
                const active = difficultyFilter === d;
                return (
                  <div key={d} onClick={() => setDifficultyFilter(d)} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <span style={{
                      width: 14, height: 14, borderRadius: 4,
                      border: '1px solid var(--border-strong)',
                      background: active ? '#22C55E' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#052e16',
                    }}>{active && <Icon name="check" size={10} stroke={3.5} />}</span>
                    <span style={{ fontSize: 12, color: active ? 'var(--text)' : 'var(--text-2)' }}>
                      {DIFF_LABELS[d] || d}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <button className="btn btn-ghost" onClick={() => { setMuscleFilter('Tous'); setDifficultyFilter('Tous'); }} style={{ width: '100%', justifyContent: 'flex-start', fontSize: 11.5, color: 'var(--text-3)' }}>
            Réinitialiser
          </button>
        </div>

        <div style={{ overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 14, gap: 8 }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 380 }}>
              <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-4)' }}>
                <Icon name="search" size={14} />
              </span>
              <input className="input" placeholder="Cherche un exercice…" style={{ paddingLeft: 32, fontSize: 13 }} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginLeft: 4 }} className="mono">
              {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            </div>
          </div>

          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement...</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>Aucun exercice trouvé.</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, alignContent: 'start' }}>
              {filtered.map(ex => {
                const imgUrl = getExerciseImage(ex.name);
                return (
                  <div key={ex.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column' }}>
                    {imgUrl ? (
                      <div style={{ marginBottom: 12, borderRadius: 8, overflow: 'hidden', background: 'transparent', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={imgUrl} alt={ex.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} loading="lazy" />
                      </div>
                    ) : (
                      <div style={{ marginBottom: 12, borderRadius: 8, background: 'var(--bg-3)', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-4)' }}>
                        <Icon name="dumbbell" size={32} opacity={0.3} />
                      </div>
                    )}
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, lineHeight: 1.25 }}>{ex.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                    {ex.muscleGroup && <span style={{ fontSize: 10.5, padding: '2px 7px', borderRadius: 999, background: 'var(--green-soft)', color: '#86EFAC' }}>{MUSCLE_LABELS[ex.muscleGroup] || ex.muscleGroup}</span>}
                    {ex.equipment && <span style={{ fontSize: 10.5, padding: '2px 7px', borderRadius: 999, background: 'var(--bg-3)', color: 'var(--text-3)' }}>{EQUIP_LABELS[ex.equipment] || ex.equipment}</span>}
                    {ex.category && <span style={{ fontSize: 10.5, padding: '2px 7px', borderRadius: 999, background: 'var(--bg-3)', color: 'var(--text-3)' }}>{CAT_LABELS[ex.category] || ex.category}</span>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-4)' }}>{DIFF_LABELS[ex.difficulty || ''] || ex.difficulty || 'Non défini'}</div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create exercise modal */}
      {showCreate && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}
          onClick={() => setShowCreate(false)}
        >
          <div className="card" style={{ width: 480, padding: 24 }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Créer un exercice</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 18 }}>Ajoute ton propre mouvement au catalogue.</div>

            {createError && (
              <div style={{ marginBottom: 12, padding: '8px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5', fontSize: 12 }}>
                {createError}
              </div>
            )}

            <form onSubmit={handleCreate}>
              <div style={{ marginBottom: 12 }}>
                <label className="label">Nom de l'exercice</label>
                <input className="input" placeholder="Ex: Curl incliné haltères" value={newName} onChange={e => setNewName(e.target.value)} autoFocus />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label className="label">Catégorie</label>
                  <select className="input" value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                    {Object.entries(CAT_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Groupe musculaire</label>
                  <select className="input" value={newMuscle} onChange={e => setNewMuscle(e.target.value)}>
                    {Object.entries(MUSCLE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label className="label">Équipement</label>
                  <select className="input" value={newEquipment} onChange={e => setNewEquipment(e.target.value)}>
                    {Object.entries(EQUIP_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Difficulté</label>
                  <select className="input" value={newDifficulty} onChange={e => setNewDifficulty(e.target.value)}>
                    {Object.entries(DIFF_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label className="label">Description (optionnel)</label>
                <textarea className="input" style={{ minHeight: 60 }} placeholder="Quelques mots sur le mouvement..." value={newDesc} onChange={e => setNewDesc(e.target.value)} />
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn" onClick={() => setShowCreate(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary" disabled={creating}>
                  <Icon name="plus" size={13} stroke={2.2} />
                  {creating ? 'Création...' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Shell>
  );
}
