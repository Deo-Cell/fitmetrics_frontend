import { useState, useEffect } from 'react';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import Tooltip from '../components/Tooltip';
import { sparkline } from '../components/KPI';
import { getPersonalRecords, getVolume, getVolumeHistory } from '../api/stats';
import type { PersonalRecord, VolumeStats, VolumeHistoryResponse } from '../types';

type Tab = 'volume' | 'sets' | 'reps' | 'workouts';

const MUSCLE_LABELS: Record<string, string> = {
  chest: 'PECTORAUX', back: 'DOS', shoulders: 'ÉPAULES', arms: 'BRAS', legs: 'QUADRICEPS', abs: 'ABDOS', full_body: 'FULL BODY',
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
}

function formatMonth(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '');
}

export default function Stats() {
  const [records, setRecords] = useState<PersonalRecord[]>([]);
  const [volume, setVolume] = useState<VolumeStats | null>(null);
  const [history, setHistory] = useState<VolumeHistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('volume');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  useEffect(() => {
    const to = new Date();
    const from = new Date();
    from.setMonth(from.getMonth() - 3);
    const fromStr = from.toISOString().split('T')[0];
    const toStr = to.toISOString().split('T')[0];
    setDateRange({ from: fromStr, to: toStr });

    Promise.all([
      getPersonalRecords(),
      getVolume({ from: fromStr, to: toStr }),
      getVolumeHistory(3),
    ])
      .then(([prs, vol, hist]) => {
        setRecords(prs);
        setVolume(vol);
        setHistory(hist);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Shell title="Tes statistiques" subtitle="">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement...</div>
      </Shell>
    );
  }

  const fromLabel = dateRange.from ? new Date(dateRange.from).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';
  const toLabel = dateRange.to ? new Date(dateRange.to).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';

  return (
    <Shell
      title="Tes statistiques"
      subtitle="Tout ce qui te permet de savoir si tu progresses, vraiment."
      action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px',
            background: 'var(--card-2)', borderRadius: 8, border: '1px solid var(--border)',
            fontSize: 12, color: 'var(--text-2)',
          }}>
            <Icon name="calendar" size={12} color="var(--text-3)" />
            {fromLabel} — {toLabel}
          </div>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Volume card with chart */}
        {volume && (
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Volume total</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>Sur la période sélectionnée · musculation seulement</div>
              </div>
              <div style={{ display: 'flex', gap: 3, background: 'var(--bg-2)', borderRadius: 8, padding: 3 }}>
                {([['volume', 'Volume'], ['sets', 'Sets'], ['reps', 'Reps'], ['workouts', 'Séances']] as [Tab, string][]).map(([t, label]) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    style={{
                      padding: '5px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
                      fontSize: 11, fontWeight: 500,
                      background: tab === t ? 'var(--card-2)' : 'transparent',
                      color: tab === t ? 'var(--text)' : 'var(--text-4)',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18, marginBottom: 24 }}>
              {[
                { l: 'Volume total', v: volume.totalVolume?.toLocaleString('fr-FR'), u: 'kg', d: volume.deltaVolume },
                { l: 'Sets totaux', v: volume.totalSets?.toLocaleString('fr-FR'), u: 'sets', d: volume.deltaSets },
                { l: 'Reps totales', v: volume.totalReps?.toLocaleString('fr-FR'), u: 'répétitions', d: volume.deltaReps },
                { l: 'Séances comptées', v: String(volume.workoutCount), u: 'séances', d: volume.deltaWorkouts },
              ].map(k => (
                <div key={k.l}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{k.l}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 6 }}>
                    <span className="mono" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em' }}>{k.v}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-4)' }}>{k.u}</span>
                  </div>
                  {k.d != null && (
                    <div style={{ fontSize: 11, marginTop: 4, color: k.d >= 0 ? '#6EE7B7' : '#FCA5A5' }}>
                      {k.d >= 0 ? '+' : ''}{k.d}% vs période précédente
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Line chart */}
            {history && history.points.length > 1 && (
              <div>
                <svg width="100%" height="120" viewBox="0 0 600 120" preserveAspectRatio="none" style={{ display: 'block' }}>
                  <defs>
                    <linearGradient id="g-stats" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {(() => {
                    const vals = history.points.map(p => p.volume);
                    const { line, area, pts } = sparkline(vals, 600, 110, 10);
                    return (
                      <>
                        <path d={area} fill="url(#g-stats)" />
                        <path d={line} fill="none" stroke="#22C55E" strokeWidth="2" strokeLinejoin="round" />
                        {pts.map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y} r={3.5} fill="#0F0F11" stroke="#22C55E" strokeWidth="2" />
                        ))}
                      </>
                    );
                  })()}
                </svg>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-4)', marginTop: 6 }} className="mono">
                  {history.points.filter((_, i) => i % Math.max(1, Math.floor(history.points.length / 5)) === 0).map((p, i) => (
                    <span key={i}>{formatMonth(p.date)}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Personal Records */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                Records personnels
                <span style={{ fontSize: 10.5, padding: '2px 7px', borderRadius: 999, background: 'var(--orange-soft)', color: '#FDBA74', fontWeight: 600 }}>
                  <Icon name="trophy" size={9} /> {records.length} actif{records.length > 1 ? 's' : ''}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
                Ton meilleur sur chaque mouvement, avec ton 1RM estimé
                <Tooltip tip="1RM = la charge maximale que tu pourrais soulever sur 1 répétition. On l'estime à partir de tes séries (formule d'Epley)." />
              </div>
            </div>
          </div>

          {records.length === 0 ? (
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
              Pas encore de records. Complète des séances avec des poids pour voir tes PRs ici.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {records.map((p, i) => (
                <div key={i} className="card-2" style={{ padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Icon name="trophy" size={12} color="#F97316" />
                      <span style={{ fontSize: 9.5, color: 'var(--text-4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {MUSCLE_LABELS[p.muscleGroup] || p.muscleGroup}
                      </span>
                    </div>
                    {p.deltaKg != null && (
                      <span style={{
                        fontSize: 10, padding: '2px 6px', borderRadius: 6, fontWeight: 600,
                        background: 'var(--green-soft)', color: '#6EE7B7',
                      }}>
                        +{p.deltaKg} kg
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{p.exerciseName}</div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-4)' }}>Meilleure charge</div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                        <span className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{p.bestWeight}</span>
                        <span style={{ fontSize: 10.5, color: 'var(--text-4)' }}>kg × {p.bestReps}</span>
                      </div>
                    </div>
                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                      <div style={{ fontSize: 10, color: 'var(--text-4)' }}>1RM estimé</div>
                      <div className="mono" style={{ fontSize: 16, fontWeight: 600, color: '#FDBA74' }}>{Math.round(p.estimated1RM)} kg</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border-soft)' }}>
                    <span style={{ fontSize: 10.5, color: 'var(--text-4)' }}>
                      Battu {formatDate(p.achievedAt)}
                    </span>
                    {/* TODO: Implémenter la vue de progression détaillée par exercice (graphique d'historique du 1RM) */}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
