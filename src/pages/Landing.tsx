import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import { useTheme } from '../context/ThemeContext';
import { WORKOUT_TYPES } from '../components/TypeBadge';
import TypeBadge from '../components/TypeBadge';
import { sparkline } from '../components/KPI';
import {
  FadeIn,
  AnimatedCounter,
  FloatingOrbs,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/animations';
import { BackgroundBeams, SpotlightCard, Meteors } from '../components/premium';
import {
  TestimonialsSection,
  StatsMarquee,
  HowItWorksSection,
  PricingSection,
  CTABanner,
} from '../components/premium-sections';

const smoothEase: [number, number, number, number] = [0.25, 0.4, 0.25, 1];

function AnimatedTitle() {
  const words = ['Chaque rep,', 'chaque km,'];
  return (
    <h1 style={{ fontSize: 60, lineHeight: 1.02, letterSpacing: '-0.035em', fontWeight: 700 }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: smoothEase }}
          style={{ display: 'block' }}
        >
          {word}
        </motion.span>
      ))}
      <motion.span
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.8, ease: smoothEase }}
        className="gradient-text-animated"
        style={{
          display: 'block',
          background: 'linear-gradient(90deg, #22C55E, #3B82F6, #22C55E)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        quantifié.
      </motion.span>
    </h1>
  );
}

function HeroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: 0.5, duration: 1, ease: smoothEase }}
      style={{ position: 'relative', perspective: 1000 }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="card" style={{ padding: 16, position: 'relative', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Logo size={16} />
            <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-4)' }} className="mono">leo.marchand</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8, marginBottom: 10 }}>
            {[
              { l: 'Série', v: '14', u: 'jours', c: '#F97316', i: 'flame' },
              { l: 'Cette semaine', v: '5', u: 'séances', c: '#22C55E', i: 'dumbbell' },
            ].map((k, idx) => (
              <motion.div
                key={k.l}
                className="card-2"
                style={{ padding: 12 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + idx * 0.1, duration: 0.5, ease: smoothEase }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, color: 'var(--text-3)' }}>
                  <Icon name={k.i} size={11} color={k.c} />
                  {k.l}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6 }}>
                  <span className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{k.v}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-4)' }}>{k.u}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="card-2" style={{ padding: 12, marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 8 }}>
              <span style={{ color: 'var(--text-3)' }}>Volume hebdo (kg)</span>
              <span className="mono" style={{ color: '#22C55E' }}>+18%</span>
            </div>
            <svg width="100%" height="70" viewBox="0 0 240 70" preserveAspectRatio="none">
              {(() => {
                const vals = [42, 38, 51, 48, 64, 58, 71];
                const { line, area } = sparkline(vals, 240, 70, 4);
                return <>
                  <defs>
                    <linearGradient id="g-hero" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={area}
                    fill="url(#g-hero)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                  />
                  <motion.path
                    d={line}
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="1.8"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1, duration: 1.5, ease: smoothEase }}
                  />
                </>;
              })()}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5, color: 'var(--text-4)', marginTop: 4 }} className="mono">
              <span>LUN</span><span>MAR</span><span>MER</span><span>JEU</span><span>VEN</span><span>SAM</span><span>DIM</span>
            </div>
          </div>
          {[
            { n: 'Push — pectoraux & triceps', t: 'strength', d: "aujourd'hui" },
            { n: 'Course fractionnée 5×400m', t: 'cardio', d: 'hier' },
            { n: 'HIIT bas du corps', t: 'hiit', d: 'lun.' },
          ].map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 + i * 0.12, duration: 0.5, ease: smoothEase }}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8,
                border: '1px solid var(--border-soft)', marginBottom: 6, background: 'var(--card-2)',
              }}
            >
              <div style={{ width: 6, height: 28, borderRadius: 3, background: WORKOUT_TYPES[w.t].color, opacity: 0.7 }} />
              <div style={{ flex: 1, fontSize: 12, fontWeight: 500 }}>{w.n}</div>
              <TypeBadge t={w.t} />
              <span style={{ fontSize: 10.5, color: 'var(--text-4)' }} className="mono">{w.d}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Landing() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-1)', overflow: 'hidden', position: 'relative' }}>
      <FloatingOrbs />
      <BackgroundBeams />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: smoothEase }}
        style={{
          display: 'flex', alignItems: 'center', padding: '18px 36px',
          borderBottom: '1px solid var(--border-soft)',
          position: 'relative', zIndex: 10,
          backdropFilter: 'blur(12px)',
          background: theme === 'dark' ? 'rgba(15, 15, 17, 0.8)' : 'rgba(255, 255, 255, 0.85)',
        }}
      >
        <Logo />
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 28, fontSize: 13.5, color: 'var(--text-2)' }}>
          {[
            { label: 'Fonctionnalités', target: 'fonctionnalites' },
            { label: 'Comment ça marche', target: 'comment-ca-marche' },
            { label: 'Tarifs', target: 'tarifs' },
            { label: 'À propos', target: 'a-propos' },
          ].map((item, i) => (
            <motion.span
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: smoothEase }}
              style={{ cursor: 'pointer' }}
              whileHover={{ color: '#22C55E' }}
              onClick={() => document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {item.label}
            </motion.span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn btn-ghost" style={{ padding: 9 }} onClick={toggleTheme} aria-label="Changer le thème">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
          <Link to="/login" className="btn btn-ghost">Se connecter</Link>
          <Link to="/register" className="btn btn-primary">Créer mon compte</Link>
        </div>
      </motion.header>

      {/* Hero section */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40,
        padding: '64px 56px 0', alignItems: 'center', maxWidth: 1280, margin: '0 auto',
        position: 'relative', zIndex: 1,
      }}>
        <div>
          <FadeIn delay={0.1}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '5px 11px 5px 7px', borderRadius: 999,
              border: '1px solid var(--border)', background: 'var(--card)',
              fontSize: 11.5, color: 'var(--text-2)', marginBottom: 22,
            }}>
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ background: 'var(--green-soft)', color: '#86EFAC', padding: '2px 7px', borderRadius: 999, fontSize: 10, fontWeight: 600 }}
              >
                NOUVEAU
              </motion.span>
              Suivi nutrition + calculateur TDEE intégré
            </div>
          </FadeIn>

          <AnimatedTitle />

          <FadeIn delay={0.8} y={20}>
            <p style={{ fontSize: 16, color: 'var(--text-3)', marginTop: 22, maxWidth: 460, lineHeight: 1.5 }}>
              Le tableau de bord fitness pour les athlètes qui veulent voir leurs progrès noir sur blanc.
              Séances, records, volumes, nutrition — tout au même endroit, rien d'inutile.
            </p>
          </FadeIn>

          <FadeIn delay={1}>
            <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link to="/register" className="btn btn-primary btn-lg" style={{ paddingInline: 22 }}>
                  Créer mon compte
                  <Icon name="arrow" size={15} stroke={2} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link to="/register" className="btn btn-lg">
                  <Icon name="play" size={11} color="#86EFAC" />
                  Voir la démo
                </Link>
              </motion.div>
            </div>
          </FadeIn>

          <FadeIn delay={1.2}>
            <div style={{ display: 'flex', gap: 28, marginTop: 38, fontSize: 12 }}>
              <div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>
                  <AnimatedCounter value={12} suffix="k+" />
                </div>
                <div style={{ color: 'var(--text-4)' }}>Athlètes actifs</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>
                  <AnimatedCounter value={4.8} suffix="M" />
                </div>
                <div style={{ color: 'var(--text-4)' }}>Séances loggées</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: '#22C55E' }}>
                  <AnimatedCounter value={4.9} />
                </div>
                <div style={{ color: 'var(--text-4)' }}>★ App Store</div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div style={{ position: 'relative' }}>
          <motion.div
            style={{
              position: 'absolute', inset: '-40px -20px',
              background: 'radial-gradient(ellipse at 60% 40%, rgba(34,197,94,0.18), transparent 60%)',
              filter: 'blur(20px)', pointerEvents: 'none',
            }}
            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <HeroCard />
        </div>
      </div>

      {/* Features section */}
      <div id="fonctionnalites" style={{ padding: '80px 56px 60px', maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <motion.div
              style={{
                display: 'inline-block', fontSize: 11, fontWeight: 600,
                letterSpacing: '0.1em', color: '#22C55E', marginBottom: 12,
                textTransform: 'uppercase',
              }}
            >
              Fonctionnalités
            </motion.div>
            <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
              Tout ce qu'il te faut pour progresser
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.15}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
            {[
              { icon: 'dumbbell', color: '#22C55E', title: 'Log tes séances', desc: 'Musculation, cardio, HIIT, étirements. Sets, reps, charges. En 4 taps.' },
              { icon: 'chart', color: '#3B82F6', title: 'Vois tes progrès', desc: 'Records personnels, volume hebdo, séries de jours. Pas de tableurs.' },
              { icon: 'apple', color: '#F97316', title: 'Comprends ton corps', desc: 'IMC, TDEE, calories brûlées. Avec une explication, pas juste un chiffre.' },
            ].map((f, i) => (
              <StaggerItem key={i}>
                <SpotlightCard>
                  <motion.div
                    style={{ padding: 22, cursor: 'pointer' }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <motion.div
                      style={{
                        width: 38, height: 38, borderRadius: 10,
                        background: `color-mix(in srgb, ${f.color} 15%, transparent)`,
                        color: f.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: 14,
                      }}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                    >
                      <Icon name={f.icon} size={20} />
                    </motion.div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{f.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.5 }}>{f.desc}</div>
                  </motion.div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>

      {/* Stats Marquee */}
      <StatsMarquee />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Testimonials */}
      <div style={{ position: 'relative' }}>
        <Meteors />
        <TestimonialsSection />
      </div>

      {/* Pricing */}
      <PricingSection />

      {/* CTA Banner */}
      <CTABanner />
    </div>
  );
}
