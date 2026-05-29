import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import { FloatingOrbs } from '../components/animations';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const strength = Math.min(4, Math.floor(password.length / 2));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Le mot de passe doit faire au moins 6 caractères');
      return;
    }
    setLoading(true);
    try {
      await register(email, password, firstName, lastName);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-1)', display: 'grid', gridTemplateColumns: '1fr 1fr', color: 'var(--text)' }}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
        style={{
        background: 'var(--bg-0)',
        position: 'relative',
        borderRight: '1px solid var(--border-soft)',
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

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
        style={{ padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <form onSubmit={handleSubmit} style={{ width: 380, maxWidth: '100%' }}>
          <h2 style={{ fontSize: 26, marginBottom: 6 }}>Créer ton compte</h2>
          <p style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 28 }}>
            Commence à tracer tes séances en moins de 30 secondes.
          </p>

          {error && (
            <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5', fontSize: 12.5 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label className="label">Prénom</label>
              <input className="input" placeholder="Léo" value={firstName} onChange={e => setFirstName(e.target.value)} />
            </div>
            <div>
              <label className="label">Nom</label>
              <input className="input" placeholder="Marchand" value={lastName} onChange={e => setLastName(e.target.value)} />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="leo@exemple.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div style={{ marginBottom: 6 }}>
            <label className="label">Mot de passe</label>
            <input className="input" type="password" placeholder="6 caractères minimum" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: password.length >= 6 ? '#6EE7B7' : 'var(--text-3)', marginBottom: 4 }}>
            <Icon name="check" size={12} color={password.length >= 6 ? '#22C55E' : 'var(--text-4)'} stroke={2.4} />
            6 caractères minimum
          </div>
          <div style={{ display: 'flex', gap: 3, marginBottom: 22 }}>
            {[1, 2, 3, 4].map(i => (
              <span key={i} style={{
                flex: 1, height: 3, borderRadius: 999,
                background: i <= strength ? '#22C55E' : 'rgba(34,197,94,0.18)',
              }} />
            ))}
          </div>

          <button className="btn btn-primary btn-lg" style={{ width: '100%', marginBottom: 14 }} disabled={loading}>
            {loading ? 'Création...' : 'Créer mon compte'}
            {!loading && <Icon name="arrow" size={14} stroke={2.2} />}
          </button>

          <p style={{ fontSize: 11.5, color: 'var(--text-4)', textAlign: 'center', lineHeight: 1.5, marginBottom: 22 }}>
            En t'inscrivant, tu acceptes nos <span style={{ color: 'var(--text-2)', textDecoration: 'underline' }}>conditions</span> et notre <span style={{ color: 'var(--text-2)', textDecoration: 'underline' }}>politique de confidentialité</span>.
          </p>

          <div className="divider" style={{ margin: '0 0 18px' }} />

          <div style={{ fontSize: 13, color: 'var(--text-3)', textAlign: 'center' }}>
            Déjà un compte ? <Link to="/login" style={{ color: '#22C55E', fontWeight: 600, textDecoration: 'none' }}>Se connecter</Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
