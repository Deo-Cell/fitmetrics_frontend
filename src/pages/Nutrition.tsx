import { useState, useEffect } from 'react';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import Tooltip from '../components/Tooltip';
import { getBMI, getTDEE, getCaloriesBurned } from '../api/nutrition';
import type { BMIData, TDEEData, CaloriesData } from '../types';

const WORKOUT_TYPES = [
  { value: 'strength', label: 'Musculation', icon: 'dumbbell' },
  { value: 'cardio', label: 'Cardio', icon: 'heart' },
  { value: 'hiit', label: 'HIIT intensité élevée', icon: 'bolt' },
  { value: 'stretching', label: 'Étirements', icon: 'target' },
  { value: 'bodyweight', label: 'Poids du corps', icon: 'dumbbell' },
  { value: 'mixed', label: 'Mixte', icon: 'bolt' },
];

const ACTIVITY_LABELS: Record<string, string> = {
  sedentary: 'sédentaire',
  light: 'légère',
  moderate: 'modérée',
  active: 'active',
  very_active: 'très active',
};

export default function Nutrition() {
  const [bmiData, setBmiData] = useState<BMIData | null>(null);
  const [tdeeData, setTdeeData] = useState<TDEEData | null>(null);
  const [calories, setCalories] = useState<CaloriesData | null>(null);
  const [duration, setDuration] = useState('45');
  const [workoutType, setWorkoutType] = useState('hiit');
  const [loading, setLoading] = useState(true);
  const [profileIncomplete, setProfileIncomplete] = useState(false);

  useEffect(() => {
    Promise.all([
      getBMI().catch((err: Error & { status?: number }) => { if (err.status === 400) setProfileIncomplete(true); return null; }),
      getTDEE().catch((err: Error & { status?: number }) => { if (err.status === 400) setProfileIncomplete(true); return null; }),
    ])
      .then(([bmi, tdee]) => {
        setBmiData(bmi);
        setTdeeData(tdee);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (duration && parseInt(duration) > 0) {
      getCaloriesBurned(duration, workoutType)
        .then(setCalories)
        .catch(() => setCalories(null));
    }
  }, [duration, workoutType]);

  if (loading) {
    return (
      <Shell title="Nutrition" subtitle="">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement...</div>
      </Shell>
    );
  }

  if (profileIncomplete && !bmiData && !tdeeData) {
    return (
      <Shell title="Nutrition" subtitle="Comprends ton corps sans tableurs ni calculs compliqués.">
        <div className="card" style={{ padding: 32, textAlign: 'center' }}>
          <Icon name="info" size={24} color="#3B82F6" />
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 12 }}>Complète ton profil d'abord</div>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 8, maxWidth: 400, margin: '8px auto 0' }}>
            Pour calculer ton IMC et ton TDEE, on a besoin de ton poids, ta taille, ton âge et ton genre. Rendez-vous dans ton profil.
          </div>
        </div>
      </Shell>
    );
  }

  const bmi = bmiData?.bmi;
  const bmiPct = bmi ? Math.min(1, Math.max(0, (bmi - 14) / (40 - 14))) : 0;
  const angle = -90 + bmiPct * 180;

  const categoryLabels: Record<string, string> = { underweight: 'Maigreur', normal: 'Zone normale', overweight: 'Surpoids', obese: 'Obésité' };

  const calPerMin = calories ? (calories.caloriesBurned / calories.durationMinutes).toFixed(0) : null;

  return (
    <Shell
      title="Nutrition"
      subtitle="Comprends ton corps sans tableurs ni calculs compliqués."
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* BMI Card */}
          {bmiData && (
            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    Indice de masse corporelle (IMC)
                    <Tooltip tip="IMC = ton poids divisé par ta taille au carré. C'est un repère, pas une vérité." />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-4)', marginTop: 3 }}>
                    D'après {bmiData.weight} kg pour {(bmiData.heightCm / 100).toFixed(2)} m
                  </div>
                </div>
                <span className="badge badge-done" style={{ fontSize: 11, padding: '4px 10px' }}>
                  {categoryLabels[bmiData.category] || bmiData.category}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <div style={{ position: 'relative', width: 200, height: 140 }}>
                  <svg viewBox="0 0 200 140" width="200" height="140">
                    <defs>
                      <linearGradient id="bmi-grad" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="33%" stopColor="#22C55E" />
                        <stop offset="66%" stopColor="#EAB308" />
                        <stop offset="100%" stopColor="#EF4444" />
                      </linearGradient>
                    </defs>
                    <path d="M 20 120 A 80 80 0 0 1 180 120" fill="none" stroke="var(--bg-3)" strokeWidth="14" strokeLinecap="round" />
                    <path d="M 20 120 A 80 80 0 0 1 180 120" fill="none" stroke="url(#bmi-grad)" strokeWidth="14" strokeLinecap="round"
                      strokeDasharray={`${251 * bmiPct} 251`} />
                    <g transform={`translate(100 120) rotate(${angle})`}>
                      <line x1="0" y1="0" x2="0" y2="-72" stroke="#F5F6F7" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="0" cy="0" r="5" fill="#F5F6F7" />
                      <circle cx="0" cy="0" r="2" fill="#0F0F11" />
                    </g>
                  </svg>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center' }}>
                    <div className="mono" style={{ fontSize: 30, fontWeight: 700 }}>{bmi}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>kg/m²</div>
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  {[
                    { l: 'Maigreur', r: '< 18.5', c: '#3B82F6', k: 'underweight' },
                    { l: 'Normal', r: '18.5–24.9', c: '#22C55E', k: 'normal' },
                    { l: 'Surpoids', r: '25–29.9', c: '#EAB308', k: 'overweight' },
                    { l: 'Obésité', r: '≥ 30', c: '#EF4444', k: 'obese' },
                  ].map(z => (
                    <div key={z.l} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '6px 10px',
                      borderRadius: 7,
                      background: bmiData.category === z.k ? 'var(--green-soft)' : 'transparent',
                      border: bmiData.category === z.k ? '1px solid rgba(34,197,94,0.20)' : '1px solid transparent',
                      marginBottom: 3,
                    }}>
                      <span style={{ width: 6, height: 14, borderRadius: 3, background: z.c }} />
                      <span style={{ fontSize: 12.5, fontWeight: bmiData.category === z.k ? 600 : 500, color: bmiData.category === z.k ? 'var(--text)' : 'var(--text-2)' }}>{z.l}</span>
                      <span className="mono" style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-4)' }}>{z.r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Calories Calculator */}
          <div className="card" style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>Combien de calories tu vas brûler ?</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
                Choisis le type d'activité et la durée, on calcule.
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div>
                <label className="label">Type d'activité</label>
                <select className="input" value={workoutType} onChange={e => setWorkoutType(e.target.value)} style={{ fontSize: 13 }}>
                  {WORKOUT_TYPES.map(t => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Durée (minutes)</label>
                <input className="input" type="number" value={duration} onChange={e => setDuration(e.target.value)} min="1" />
              </div>
            </div>

            {calories && (
              <div style={{
                padding: 18, borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(34,197,94,0.06))',
                border: '1px solid rgba(249,115,22,0.28)',
                display: 'flex', alignItems: 'center', gap: 22,
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 12,
                  background: 'rgba(249,115,22,0.20)', color: '#F97316',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name="flame" size={24} />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Estimation pour cette séance</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                    <span className="mono" style={{ fontSize: 36, fontWeight: 700, color: '#FDBA74' }}>{calories.caloriesBurned}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-3)' }}>kcal brûlées</span>
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-4)' }}>≈ {calPerMin} kcal / min</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-4)', marginTop: 2 }}>
                    basé sur ton poids · {tdeeData?.profile?.weight || '—'} kg
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column - TDEE */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {tdeeData && (
            <div className="card" style={{ padding: 22, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: 'var(--blue-soft)', color: '#93C5FD',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name="target" size={16} />
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    TDEE — Dépense énergétique
                    <Tooltip tip="TDEE = les calories que ton corps brûle chaque jour, au repos + via tes activités." />
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>D'après ton profil et ton niveau d'activité</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '18px 0 4px' }}>
                <span className="mono" style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-0.03em' }}>
                  {tdeeData.tdee.toLocaleString('fr-FR')}
                </span>
                <span style={{ fontSize: 14, color: 'var(--text-3)' }}>kcal / jour</span>
              </div>

              {/* Target */}
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 16 }}>
                Pour {tdeeData.target.goalLabel} · vise{' '}
                <span className="mono" style={{ color: '#22C55E' }}>
                  {tdeeData.target.min.toLocaleString('fr-FR')}–{tdeeData.target.max.toLocaleString('fr-FR')}
                </span>{' '}kcal
              </div>

              {/* Breakdown bar */}
              <div style={{ display: 'flex', height: 10, borderRadius: 5, overflow: 'hidden', marginBottom: 18 }}>
                {tdeeData.breakdown.map((item, i) => (
                  <div key={i} style={{ flex: item.pct, background: item.color }} />
                ))}
              </div>

              {/* Breakdown details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {tdeeData.breakdown.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '9px 0', borderBottom: i < tdeeData.breakdown.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color }} />
                    <div style={{ marginLeft: 10, flex: 1 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{item.label}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-4)', marginTop: 1 }}>{item.sublabel}</div>
                    </div>
                    <span className="mono" style={{ fontSize: 13.5, fontWeight: 600 }}>{item.value.toLocaleString('fr-FR')}</span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--text-4)', marginLeft: 8, width: 28, textAlign: 'right' }}>{item.pct}%</span>
                  </div>
                ))}
              </div>

              {/* Coach tip */}
              <div style={{
                marginTop: 16, padding: '12px 14px', borderRadius: 10,
                background: 'var(--bg-2)', border: '1px solid var(--border)',
                display: 'flex', gap: 10, alignItems: 'flex-start',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: '#3B82F6', marginTop: 5, flexShrink: 0 }} />
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--text-2)' }}>Conseil de coach :</strong>{' '}
                  ton activité est marquée "{ACTIVITY_LABELS[tdeeData.activityLevel] || tdeeData.activityLevel}".
                  Si tu commences à t'entraîner 5×/semaine, on passe à{' '}
                  <span className="mono" style={{ color: '#22C55E' }}>
                    {Math.round(tdeeData.bmr * 1.725).toLocaleString('fr-FR')}
                  </span>{' '}kcal.{' '}
                  <span style={{ color: '#22C55E', cursor: 'pointer' }}>Mettre à jour →</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
