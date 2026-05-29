import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icon';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import { getDashboard } from '../api/stats';
import { getProfile } from '../api/profile';
import type { DashboardStats, Profile } from '../types';

const items = [
  { id: 'dashboard', to: '/dashboard', label: 'Tableau de bord', icon: 'dashboard' },
  { id: 'workouts', to: '/workouts', label: 'Séances', icon: 'dumbbell' },
  { id: 'catalog', to: '/exercises', label: 'Exercices', icon: 'catalog' },
  { id: 'stats', to: '/stats', label: 'Stats', icon: 'chart' },
  { id: 'nutrition', to: '/nutrition', label: 'Nutrition', icon: 'apple' },
  { id: 'profile', to: '/profile', label: 'Profil', icon: 'user' },
];

export default function Sidebar() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (user) {
      getDashboard().then(setStats).catch(() => {});
      getProfile().then(setProfile).catch(() => {});
    }
  }, [user]);

  const streak = stats?.currentStreak || 0;
  
  const LEVELS: Record<string, string> = {
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé'
  };
  const levelLabel = profile?.level ? (LEVELS[profile.level] || 'Débutant') : 'Non défini';

  const firstName = user?.firstName && user.firstName !== user.email 
    ? user.firstName 
    : user?.email?.split('@')[0] || 'Athlète';
  const lastName = user?.lastName || '';
  const fullName = lastName ? `${firstName} ${lastName}` : firstName;
  
  let initials = 'U';
  if (firstName && lastName) {
    initials = `${firstName[0]}${lastName[0]}`.toUpperCase();
  } else if (firstName) {
    initials = firstName.slice(0, 2).toUpperCase();
  }

  return (
    <aside style={{
      width: 236,
      background: 'var(--bg-0)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 14px',
      flex: '0 0 auto',
      height: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{ padding: '4px 8px 22px' }}><Logo /></div>

      <div style={{ fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-4)', padding: '0 10px 8px' }}>Menu</div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <NavLink
              to={item.to}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 11,
                padding: '9px 10px', borderRadius: 8,
                background: isActive ? 'var(--green-soft)' : 'transparent',
                color: isActive ? '#86EFAC' : 'var(--text-2)',
                fontSize: 13, fontWeight: isActive ? 600 : 500,
                border: isActive ? '1px solid rgba(34,197,94,0.20)' : '1px solid transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon name={item.icon} size={17} stroke={isActive ? 1.8 : 1.6} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-dot"
                      style={{ width: 5, height: 5, borderRadius: 999, background: '#22C55E', boxShadow: '0 0 8px #22C55E' }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 13,
          marginBottom: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Icon name="flame" size={14} color="#F97316" />
            <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Série en cours</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span className="mono" style={{ fontSize: 26, fontWeight: 700, color: '#F97316' }}>{streak}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>jours</span>
          </div>
          <div style={{ display: 'flex', gap: 3, marginTop: 9 }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} style={{
                flex: 1, height: 4, borderRadius: 1,
                background: i < streak ? '#F97316' : 'rgba(249,115,22,0.25)',
              }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 999,
            background: 'linear-gradient(135deg,#22C55E,#16A34A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#052e16', fontSize: 12, fontWeight: 700,
          }}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fullName}</div>
            <div style={{ fontSize: 11, color: 'var(--text-4)' }}>{levelLabel}</div>
          </div>
          <NavLink to="/profile" style={{ display: 'flex', color: 'inherit' }}>
            <Icon name="settings" size={15} color="var(--text-3)" />
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
