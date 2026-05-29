import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import KPI from '../components/KPI';
import { sparkline } from '../components/KPI';
import { WORKOUT_TYPES } from '../components/TypeBadge';
import { useAuth } from '../context/AuthContext';
import { getDashboard, getVolumeDaily } from '../api/stats';
import { getWorkouts } from '../api/workouts';
import { FadeIn, StaggerContainer, StaggerItem, AnimatedCounter } from '../components/animations';
import type { DashboardStats, Workout, VolumeDailyResponse } from '../types';

const DAY_LABELS_SHORT = ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'];
const smoothEase: [number, number, number, number] = [0.25, 0.4, 0.25, 1];

function getDayLabel(dateStr: string): string {
  const d = new Date(dateStr);
  return DAY_LABELS_SHORT[d.getDay()];
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h${m.toString().padStart(2, '0')}`;
  return `${m} min`;
}

const TODAY_STR = new Date().toDateString();
const YESTERDAY_STR = new Date(Date.now() - 86400000).toDateString();

type Period = 'week' | 'month' | '90d';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [volumeData, setVolumeData] = useState<VolumeDailyResponse | null>(null);
  const [period, setPeriod] = useState<Period>('week');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboard(), getWorkouts()])
      .then(([dashData, workoutsData]) => {
        setStats(dashData);
        setRecentWorkouts(workoutsData.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    getVolumeDaily(period).then(setVolumeData).catch(() => {});
  }, [period]);

  const firstName = user?.firstName || user?.email?.split('@')[0] || 'Athlète';

  if (loading) {
    return (
      <Shell title="Chargement..." subtitle="">
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60, color: 'var(--text-3)' }}>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Chargement de tes données...
          </motion.div>
        </div>
      </Shell>
    );
  }

  const topRecord = stats?.topRecords?.[0];
  const streakValues = [3, 5, 4, 7, 6, 8, stats?.currentStreak || 0];
  const weekValues = [2, 3, 4, 3, 5, 4, stats?.thisWeekWorkouts || 0];
  const totalValues = [80, 95, 105, 115, 125, 135, stats?.totalWorkouts || 0];
  const recordValues = topRecord ? [70, 75, 80, 82, 85, 88, topRecord.bestWeight] : [];

  return (
    <Shell
      title={`Salut, ${firstName} 👋`}
      subtitle={`Tu as ${stats?.thisWeekWorkouts || 0} séance${(stats?.thisWeekWorkouts || 0) > 1 ? 's' : ''} cette semaine.`}
      action={
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Link to="/workouts/new" className="btn btn-primary">
            <Icon name="plus" size={14} stroke={2.2} />
            Commencer une séance
          </Link>
        </motion.div>
      }
    >
      {/* KPIs row */}
      <StaggerContainer staggerDelay={0.12}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 18 }}>
          {[
            { label: 'Série en cours', value: String(stats?.currentStreak || 0), unit: 'jours', icon: 'flame', color: '#F97316', trend: sparkline(streakValues, 200, 32, 2) },
            { label: 'Séances cette semaine', value: String(stats?.thisWeekWorkouts || 0), icon: 'dumbbell', color: '#22C55E', trend: sparkline(weekValues, 200, 32, 2) },
            { label: 'Séances totales', value: String(stats?.totalWorkouts || 0), icon: 'calendar', color: '#3B82F6', trend: sparkline(totalValues, 200, 32, 2) },
            { label: 'Ton record du moment', value: topRecord ? String(topRecord.bestWeight) : '—', unit: topRecord ? `kg · ${topRecord.exerciseName}` : '', icon: 'trophy', color: '#F97316', trend: recordValues.length > 0 ? sparkline(recordValues, 200, 32, 2) : undefined },
          ].map((kpi, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -3, boxShadow: `0 12px 30px -8px ${kpi.color}22` }} transition={{ duration: 0.2 }}>
                <KPI {...kpi} />
              </motion.div>
            </StaggerItem>
          ))}
        </div>
      </StaggerContainer>

      {/* Main content: chart + recent workouts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 14 }}>
        {/* Volume chart */}
        <FadeIn delay={0.4} y={20}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Volume d'entraînement</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 4 }}>Total soulevé cette semaine, par jour</div>
              </div>
              <div style={{ display: 'flex', gap: 4, background: 'var(--bg-2)', borderRadius: 8, padding: 3 }}>
                {([['week', 'Semaine'], ['month', 'Mois'], ['90d', '90j']] as [Period, string][]).map(([p, label]) => (
                  <motion.button
                    key={p}
                    onClick={() => setPeriod(p)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: '5px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
                      fontSize: 11, fontWeight: 500,
                      background: period === p ? 'var(--card-2)' : 'transparent',
                      color: period === p ? 'var(--text)' : 'var(--text-4)',
                    }}
                  >
                    {label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 14, fontSize: 11 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: '#22C55E' }} />
                <span style={{ color: 'var(--text-3)' }}>Musculation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: '#3B82F6' }} />
                <span style={{ color: 'var(--text-3)' }}>Cardio</span>
              </div>
            </div>

            <div style={{ height: 200, display: 'flex', alignItems: 'flex-end', gap: period === 'week' ? 12 : 4, padding: '0 8px' }}>
              {volumeData?.days.map((day, i) => {
                const maxVol = Math.max(...volumeData.days.map(d => d.strength + d.cardio), 1);
                const total = day.strength + day.cardio;
                const heightPct = (total / maxVol) * 100;
                const strengthPct = total > 0 ? (day.strength / total) * 100 : 0;
                return (
                  <motion.div
                    key={i}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ delay: 0.6 + i * 0.06, duration: 0.5, ease: smoothEase }}
                  >
                    <div style={{ width: '100%', height: 170, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                      {total > 0 && (
                        <motion.div
                          style={{ width: '100%', borderRadius: 4, overflow: 'hidden', display: 'flex', flexDirection: 'column', transformOrigin: 'bottom' }}
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{ delay: 0.7 + i * 0.06, duration: 0.7, ease: smoothEase }}
                        >
                          <div style={{ flex: strengthPct, background: '#22C55E', borderRadius: day.cardio > 0 ? '4px 4px 0 0' : 4 }} />
                          {day.cardio > 0 && (
                            <div style={{ flex: 100 - strengthPct, background: '#3B82F6', borderRadius: '0 0 4px 4px' }} />
                          )}
                        </motion.div>
                      )}
                    </div>
                    <span className="mono" style={{ fontSize: 9.5, color: 'var(--text-4)' }}>
                      {getDayLabel(day.date)}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-soft)', display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span className="mono" style={{ fontSize: 32, fontWeight: 700 }}>
                <AnimatedCounter value={volumeData?.totalVolume || 0} duration={2} />
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-3)' }}>kg soulevés</span>
              {volumeData?.deltaPercent != null && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.4 }}
                  style={{
                    marginLeft: 8, padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                    background: volumeData.deltaPercent >= 0 ? 'var(--green-soft)' : 'var(--red-soft)',
                    color: volumeData.deltaPercent >= 0 ? '#6EE7B7' : '#FCA5A5',
                  }}
                >
                  {volumeData.deltaPercent >= 0 ? '+' : ''}{volumeData.deltaPercent}% vs semaine passée
                </motion.span>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Recent workouts */}
        <FadeIn delay={0.5} y={20}>
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Tes dernières séances</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>4 dernières · cliquer pour les détails</div>
              </div>
              <Link to="/workouts" style={{ fontSize: 12, color: '#22C55E', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}>
                Voir tout <Icon name="chevron" size={11} stroke={2} />
              </Link>
            </div>

            {recentWorkouts.length === 0 ? (
              <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)', fontSize: 13, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Pas encore de séance. <Link to="/workouts/new" style={{ color: '#22C55E', marginLeft: 4 }}>Commence ici</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                {recentWorkouts.map((w, idx) => {
                  const type = w.type || 'strength';
                  const typeInfo = WORKOUT_TYPES[type] || WORKOUT_TYPES.strength;
                  const setsCount = w.exercises?.length || 0;
                  const isInProgress = w.status === 'in_progress';
                  const dateStr = w.completedAt || w.createdAt;
                  const dateObj = new Date(dateStr);
                  const isToday = TODAY_STR === dateObj.toDateString();
                  const isYesterday = YESTERDAY_STR === dateObj.toDateString();
                  const dayLabel = isToday ? "Aujourd'hui" : isYesterday ? 'Hier' : dateObj.toLocaleDateString('fr-FR', { weekday: 'short' });
                  const timeLabel = dateObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

                  return (
                    <motion.div
                      key={w.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + idx * 0.1, duration: 0.4, ease: smoothEase }}
                    >
                      <Link to={`/workouts/${w.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <motion.div
                          className="card-2"
                          style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
                          whileHover={{ x: 4, borderColor: `${typeInfo.color}44`, boxShadow: `0 4px 20px -6px ${typeInfo.color}33` }}
                          transition={{ duration: 0.2 }}
                        >
                          <div style={{
                            width: 38, height: 38, borderRadius: 9,
                            background: `color-mix(in srgb, ${typeInfo.color} 14%, transparent)`,
                            color: typeInfo.color,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flex: '0 0 auto',
                          }}>
                            <Icon name={type === 'cardio' ? 'heart' : type === 'hiit' ? 'bolt' : 'dumbbell'} size={17} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {w.name || 'Séance sans nom'}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontSize: 11, color: 'var(--text-4)' }}>
                              <span>{dayLabel} · {timeLabel}</span>
                              {w.duration && <><span>·</span><span>{formatDuration(w.duration)}</span></>}
                              {setsCount > 0 && <><span>·</span><span>{setsCount} sets</span></>}
                            </div>
                          </div>
                          {isInProgress ? (
                            <span className="badge badge-progress"><span className="dot" />En cours</span>
                          ) : (
                            <Icon name="check" size={14} color="#22C55E" stroke={2.4} />
                          )}
                        </motion.div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </Shell>
  );
}
