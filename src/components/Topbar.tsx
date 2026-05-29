import type { ReactNode } from 'react';
import Icon from './Icon';
import { useTheme } from '../context/ThemeContext';

interface TopbarProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function Topbar({ title, subtitle, children }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 18,
      padding: '20px 28px 18px',
      borderBottom: '1px solid var(--border-soft)',
    }}>
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>{title}</h1>
        {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{subtitle}</div>}
      </div>
      <div style={{ position: 'relative', width: 280 }}>
        <div style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-4)' }}>
          <Icon name="search" size={14} />
        </div>
        <input className="input" placeholder="Rechercher un exercice, une séance..." style={{ paddingLeft: 34, fontSize: 12.5 }} />
      </div>
      <button className="btn btn-ghost" style={{ padding: 9 }} onClick={toggleTheme} aria-label="Changer le thème">
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
      </button>
      <button className="btn btn-ghost" style={{ padding: 9 }} aria-label="Notifications">
        <Icon name="bell" size={17} />
      </button>
      {children}
    </div>
  );
}
