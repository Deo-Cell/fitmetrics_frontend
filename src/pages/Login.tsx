import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import { FloatingOrbs } from '../components/animations';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-1)', display: 'grid', gridTemplateColumns: '1fr 1fr', color: 'var(--text)' }}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        style={{ padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <form onSubmit={handleSubmit} style={{ width: 380, maxWidth: '100%' }}>
          <h2 style={{ fontSize: 26, marginBottom: 6 }}>Bon retour, athlète.</h2>
          <p style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 28 }}>
            Connecte-toi pour reprendre où tu t'es arrêté.
          </p>

          {error && (
            <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5', fontSize: 12.5 }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="leo@exemple.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
              <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>Mot de passe</span>
            </div>
            <input className="input" type="password" placeholder="Ton mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <button className="btn btn-primary btn-lg" style={{ width: '100%', marginBottom: 24, marginTop: 14 }} disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <div className="divider" style={{ margin: '0 0 18px' }} />

          <div style={{ fontSize: 13, color: 'var(--text-3)', textAlign: 'center' }}>
            Pas encore de compte ? <Link to="/register" style={{ color: '#22C55E', fontWeight: 600, textDecoration: 'none' }}>Créer mon compte</Link>
          </div>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
        style={{
        background: 'var(--bg-0)',
        position: 'relative',
        borderLeft: '1px solid var(--border-soft)',
        padding: 48,
        display: 'flex',
        flexDirection: 'column',
      }}>
        <FloatingOrbs />
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.5,
          background: `
            radial-gradient(circle at 20% 20%, rgba(34,197,94,0.15), transparent 40%),
            radial-gradient(circle at 80% 80%, rgba(59,130,246,0.10), transparent 40%)
          `,
        }} />
        <div className="gridlines" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Logo />
          <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <div>
              <div className="mono" style={{ color: '#22C55E', fontSize: 11, letterSpacing: '0.1em' }}>// FITMETRICS</div>
              <h2 style={{ fontSize: 38, lineHeight: 1.1, marginTop: 14, letterSpacing: '-0.03em' }}>
                Mesure tes<br />progrès,<br />pas tes doutes.
              </h2>
              <p style={{ marginTop: 18, fontSize: 13.5, color: 'var(--text-3)', maxWidth: 360, lineHeight: 1.5 }}>
                Les meilleurs athlètes ne devinent pas. Ils tracent, mesurent, ajustent. Rejoins-les.
              </p>
              <div style={{ marginTop: 38, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { v: '+18%', l: 'volume moyen après 90 jours' },
                  { v: '14 j', l: 'série moyenne des utilisateurs actifs' },
                  { v: '< 30s', l: 'pour logger une séance' },
                ].map(s => (
                  <div key={s.l} style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 13 }}>
                    <span className="mono" style={{ color: '#22C55E', fontWeight: 700, width: 60 }}>{s.v}</span>
                    <span style={{ color: 'var(--text-2)' }}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-4)' }}>© 2026 FitMetrics.</div>
        </div>
      </motion.div>
    </div>
  );
}
