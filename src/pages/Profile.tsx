import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { getProfile, updateProfile } from '../api/profile';
import type { Profile as ProfileType } from '../types';

const LEVELS = [
  { value: 'beginner', label: 'Débutant', desc: '< 1 an' },
  { value: 'intermediate', label: 'Intermédiaire', desc: '1–3 ans' },
  { value: 'advanced', label: 'Avancé', desc: '> 3 ans' },
];

const GOALS = [
  { value: 'weight_loss', label: 'Perte de poids' },
  { value: 'muscle_gain', label: 'Prise de muscle' },
  { value: 'endurance', label: 'Endurance' },
  { value: 'strength', label: 'Force' },
  { value: 'maintenance', label: 'Maintien' },
];

const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sédentaire' },
  { value: 'light', label: 'Légèrement actif' },
  { value: 'moderate', label: 'Modérément actif' },
  { value: 'active', label: 'Actif' },
  { value: 'very_active', label: 'Très actif' },
];

export default function Profile() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    if (!profile) return;
    setSaving(true);
    setSuccess(false);
    try {
      const updated = await updateProfile({
        weight: profile.weight ? parseFloat(String(profile.weight)) : null,
        heightCm: profile.heightCm ? parseFloat(String(profile.heightCm)) : null,
        age: profile.age ? parseInt(String(profile.age)) : null,
        gender: profile.gender || null,
        level: profile.level || null,
        goal: profile.goal || null,
        activityLevel: profile.activityLevel || null,
      });
      setProfile(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      // handled silently
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  if (loading) {
    return (
      <Shell title="Ton profil" subtitle="">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>Chargement...</div>
      </Shell>
    );
  }

  return (
    <Shell
      title="Ton profil"
      subtitle="Ces infos servent à calculer ton IMC, ton TDEE et tes estimations."
      action={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-danger" onClick={handleLogout}>
            <Icon name="logout" size={13} />
            Se déconnecter
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            <Icon name="check" size={14} stroke={2.4} />
            {saving ? 'Sauvegarde...' : 'Enregistrer'}
          </button>
        </div>
      }
    >
      {success && (
        <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 8, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#6EE7B7', fontSize: 12.5 }}>
          Profil sauvegardé avec succès !
        </div>
      )}

      <div className="card" style={{ padding: 22 }}>
        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-4)', marginBottom: 12 }}>Identité</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <div><label className="label">Email</label><input className="input" value={profile?.email || ''} disabled /></div>
          <div><label className="label">Âge</label><input className="input" type="number" value={profile?.age || ''} onChange={e => setProfile(profile ? { ...profile, age: e.target.value } : null)} /></div>
        </div>

        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-4)', marginBottom: 12 }}>Mesures physiques</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
          <div><label className="label">Poids (kg)</label><input className="input" type="number" value={profile?.weight || ''} onChange={e => setProfile(profile ? { ...profile, weight: e.target.value } : null)} /></div>
          <div><label className="label">Taille (cm)</label><input className="input" type="number" value={profile?.heightCm || ''} onChange={e => setProfile(profile ? { ...profile, heightCm: e.target.value } : null)} /></div>
          <div>
            <label className="label">Genre</label>
            <div style={{ display: 'flex', gap: 4 }}>
              {(['male', 'female'] as const).map(g => (
                <div key={g} onClick={() => setProfile(profile ? { ...profile, gender: g } : null)} style={{
                  flex: 1, padding: '10px 0', textAlign: 'center', borderRadius: 9, fontSize: 12.5,
                  background: profile?.gender === g ? 'var(--green-soft)' : 'var(--bg-2)',
                  border: profile?.gender === g ? '1px solid rgba(34,197,94,0.25)' : '1px solid var(--border)',
                  color: profile?.gender === g ? '#86EFAC' : 'var(--text-2)', fontWeight: profile?.gender === g ? 600 : 500,
                  cursor: 'pointer',
                }}>{g === 'male' ? 'Homme' : 'Femme'}</div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-4)', marginBottom: 12 }}>Niveau & objectif</div>
        <div style={{ marginBottom: 16 }}>
          <label className="label">Ton niveau actuel</label>
          <div style={{ display: 'flex', gap: 6 }}>
            {LEVELS.map(opt => (
              <div key={opt.value} onClick={() => setProfile(profile ? { ...profile, level: opt.value } : null)} style={{
                flex: 1, padding: 12, borderRadius: 10, cursor: 'pointer',
                background: profile?.level === opt.value ? 'var(--green-soft)' : 'var(--bg-2)',
                border: profile?.level === opt.value ? '1px solid rgba(34,197,94,0.30)' : '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: profile?.level === opt.value ? '#86EFAC' : 'var(--text)' }}>{opt.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-4)', marginTop: 2 }}>{opt.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label className="label">Ton objectif</label>
            <select className="input" value={profile?.goal || ''} onChange={e => setProfile(profile ? { ...profile, goal: e.target.value } : null)}>
              <option value="">Choisir...</option>
              {GOALS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Niveau d'activité quotidien</label>
            <select className="input" value={profile?.activityLevel || ''} onChange={e => setProfile(profile ? { ...profile, activityLevel: e.target.value } : null)}>
              <option value="">Choisir...</option>
              {ACTIVITY_LEVELS.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
            </select>
          </div>
        </div>
      </div>
    </Shell>
  );
}
