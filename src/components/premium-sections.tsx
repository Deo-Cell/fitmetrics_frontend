import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

const smoothEase: [number, number, number, number] = [0.25, 0.4, 0.25, 1];

// ---------------------------------------------------------------------------
// 1. TestimonialsSection
// ---------------------------------------------------------------------------

const testimonials = [
  {
    name: 'Lucas Moreau',
    role: 'Coach',
    initials: 'LM',
    stars: 5,
    quote: "FitMetrics a transforme la facon dont je suis mes athletes. Les stats en temps reel me permettent d'ajuster chaque programme avec precision.",
  },
  {
    name: 'Camille Dupont',
    role: 'Athlete',
    initials: 'CD',
    stars: 5,
    quote: "En 3 mois, j'ai battu 4 records personnels. Voir ma progression semaine apres semaine me motive enormement.",
  },
  {
    name: 'Thomas Renard',
    role: 'CrossFit',
    initials: 'TR',
    stars: 5,
    quote: "L'interface est claire, rapide, pas de superflu. Je log mes WODs en moins de 30 secondes apres chaque session.",
  },
  {
    name: 'Sarah Leclerc',
    role: 'Athlete',
    initials: 'SL',
    stars: 4,
    quote: "Le suivi nutrition + le calcul TDEE m'ont aide a comprendre pourquoi je stagnais. Maintenant je progresse chaque semaine.",
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      style={{
        padding: '80px 56px',
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: smoothEase }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#22C55E',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}
        >
          Temoignages
        </div>
        <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Ils progressent avec FitMetrics
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16,
        }}
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              delay: 0.15 * i,
              duration: 0.6,
              ease: smoothEase,
            }}
            whileHover={{
              y: -4,
              boxShadow: '0 20px 40px -15px rgba(34,197,94,0.15)',
            }}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: 24,
              cursor: 'default',
              transition: 'border-color 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'var(--green-soft)',
                  color: '#22C55E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {t.initials}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{t.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-4)' }}>{t.role}</div>
              </div>
            </div>
            <div style={{ fontSize: 14, color: '#F59E0B', marginBottom: 10, letterSpacing: 2 }}>
              {'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.6, margin: 0 }}>
              "{t.quote}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. StatsMarquee
// ---------------------------------------------------------------------------

const marqueeItems = [
  '12,000+ athletes',
  '4.8M seances',
  '99.9% uptime',
  '4.9★ App Store',
  '+18% volume moyen',
  '150+ exercices',
  '24/7 synchro',
  '< 200ms latence',
];

export function StatsMarquee() {
  return (
    <section
      style={{
        background: 'var(--bg-0)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '18px 0',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'marquee 30s linear infinite',
        }}
      >
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '0 32px',
              fontSize: 14,
              fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
              color: 'var(--text-3)',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: '#22C55E', fontSize: 8 }}>●</span>
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. HowItWorksSection
// ---------------------------------------------------------------------------

const steps = [
  {
    num: '1',
    title: 'Cree ton compte',
    desc: 'Inscription en 30 secondes. Email, mot de passe, et tu es pret a tracker.',
    icon: 'user',
  },
  {
    num: '2',
    title: 'Log tes seances',
    desc: 'Ajoute tes exercices, sets, reps et charges. En quelques taps apres chaque entrainement.',
    icon: 'dumbbell',
  },
  {
    num: '3',
    title: 'Vois tes progres',
    desc: 'Dashboard avec volume, records, series et tendances. Tout est calcule automatiquement.',
    icon: 'chart',
  },
];

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="comment-ca-marche"
      ref={ref}
      style={{
        padding: '80px 56px',
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: smoothEase }}
        style={{ textAlign: 'center', marginBottom: 56 }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#3B82F6',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}
        >
          Comment ca marche
        </div>
        <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
          3 etapes, zero friction
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 0,
          position: 'relative',
        }}
      >
        {/* Connecting line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : undefined}
          transition={{ delay: 0.4, duration: 1, ease: smoothEase }}
          style={{
            position: 'absolute',
            top: 36,
            left: '20%',
            right: '20%',
            height: 2,
            background: 'linear-gradient(90deg, #22C55E, #3B82F6, #F97316)',
            transformOrigin: 'left',
            borderRadius: 2,
            opacity: 0.4,
          }}
        />

        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              delay: 0.2 + i * 0.2,
              duration: 0.6,
              ease: smoothEase,
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '0 24px',
              position: 'relative',
            }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'var(--card)',
                border: '2px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
                position: 'relative',
                zIndex: 2,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: i === 0 ? '#22C55E' : i === 1 ? '#3B82F6' : '#F97316',
                  color: '#000',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {step.num}
              </span>
              <Icon
                name={step.icon}
                size={28}
                color={i === 0 ? '#22C55E' : i === 1 ? '#3B82F6' : '#F97316'}
              />
            </motion.div>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{step.title}</h3>
            <p style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5, margin: 0 }}>
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. PricingSection
// ---------------------------------------------------------------------------

const plans = [
  {
    name: 'Free',
    price: '0',
    period: '',
    desc: 'Pour commencer a tracker',
    features: [
      'Log illimite de seances',
      'Dashboard basique',
      'Historique 30 jours',
      'Export CSV',
    ],
    highlighted: false,
    color: 'var(--text-2)',
  },
  {
    name: 'Pro',
    price: '9.99',
    period: '/mois',
    desc: 'Pour les athletes serieux',
    features: [
      'Tout du plan Free',
      'Historique illimite',
      'Statistiques avancees',
      'Suivi nutrition & TDEE',
      'Objectifs & alertes',
      'Support prioritaire',
    ],
    highlighted: true,
    color: '#22C55E',
  },
  {
    name: 'Team',
    price: '29.99',
    period: '/mois',
    desc: 'Pour les coachs et salles',
    features: [
      'Tout du plan Pro',
      'Jusqu\'a 25 athletes',
      'Dashboard coach',
      'Programmes partages',
      'Rapports PDF',
      'API access',
    ],
    highlighted: false,
    color: '#3B82F6',
  },
];

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const handlePlanClick = (planPrice: string) => {
    if (planPrice === '0') {
      navigate('/register');
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <section
      id="tarifs"
      ref={ref}
      style={{
        padding: '80px 56px',
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: smoothEase }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#F97316',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}
        >
          Tarifs
        </div>
        <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Un plan pour chaque objectif
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          alignItems: 'stretch',
        }}
      >
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              delay: 0.15 * i,
              duration: 0.6,
              ease: smoothEase,
            }}
            whileHover={{
              y: -8,
              boxShadow: plan.highlighted
                ? '0 25px 60px -15px rgba(34,197,94,0.3)'
                : '0 20px 40px -15px rgba(0,0,0,0.4)',
            }}
            style={{
              background: 'var(--card)',
              border: plan.highlighted
                ? '1.5px solid rgba(34,197,94,0.5)'
                : '1px solid var(--border)',
              borderRadius: 14,
              padding: 28,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'pointer',
              ...(plan.highlighted
                ? {
                    boxShadow: '0 0 40px -10px rgba(34,197,94,0.2)',
                  }
                : {}),
            }}
          >
            {plan.highlighted && (
              <div
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  background: '#22C55E',
                  color: '#000',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: 999,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Recommande
              </div>
            )}

            <h3 style={{ fontSize: 18, fontWeight: 700, color: plan.color, marginBottom: 4 }}>
              {plan.name}
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-4)', marginBottom: 16 }}>{plan.desc}</p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 20 }}>
              <span
                className="mono"
                style={{ fontSize: 36, fontWeight: 700, color: 'var(--text)' }}
              >
                {plan.price}€
              </span>
              {plan.period && (
                <span style={{ fontSize: 13, color: 'var(--text-4)' }}>{plan.period}</span>
              )}
            </div>

            <div style={{ flex: 1 }}>
              {plan.features.map((feat) => (
                <div
                  key={feat}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                    fontSize: 12.5,
                    color: 'var(--text-3)',
                  }}
                >
                  <Icon name="check" size={14} color={plan.highlighted ? '#22C55E' : 'var(--text-4)'} />
                  {feat}
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handlePlanClick(plan.price)}
              style={{
                marginTop: 20,
                width: '100%',
                padding: '12px 0',
                borderRadius: 8,
                border: plan.highlighted ? 'none' : '1px solid var(--border)',
                background: plan.highlighted
                  ? 'linear-gradient(135deg, #22C55E, #16A34A)'
                  : 'transparent',
                color: plan.highlighted ? '#000' : 'var(--text-2)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {plan.price === '0' ? 'Commencer' : 'Choisir ce plan'}
            </motion.button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: smoothEase }}
            style={{
              position: 'fixed',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '14px 24px',
              fontSize: 14,
              color: 'var(--text-2)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Icon name="bolt" size={16} color="#F97316" />
            Cette fonctionnalite sera disponible prochainement !
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. CTABanner
// ---------------------------------------------------------------------------

export function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const navigate = useNavigate();

  return (
    <section
      id="a-propos"
      ref={ref}
      style={{
        padding: '60px 56px 80px',
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: smoothEase }}
        style={{
          position: 'relative',
          borderRadius: 20,
          padding: 3,
          overflow: 'hidden',
        }}
      >
        {/* Rotating conic gradient border */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: -2,
            background: 'conic-gradient(from 0deg, #22C55E, #3B82F6, #F97316, #22C55E)',
            borderRadius: 22,
            opacity: 0.7,
          }}
        />

        {/* Inner content */}
        <div
          style={{
            position: 'relative',
            background: 'var(--bg-1)',
            borderRadius: 18,
            padding: '56px 40px',
            textAlign: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Animated background effect */}
          <motion.div
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at 30% 50%, rgba(34,197,94,0.08), transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.06), transparent 50%)',
              backgroundSize: '200% 200%',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 0.2, duration: 0.6, ease: smoothEase }}
            >
              <Icon name="bolt" size={32} color="#22C55E" />
            </motion.div>

            <h2
              style={{
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                marginTop: 16,
                marginBottom: 12,
              }}
            >
              Commence a tracker tes progres
            </h2>
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-3)',
                maxWidth: 480,
                margin: '0 auto 32px',
                lineHeight: 1.5,
              }}
            >
              Rejoins 12,000+ athletes qui utilisent FitMetrics pour depasser leurs limites,
              chaque semaine.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34,197,94,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/register')}
              style={{
                padding: '14px 36px',
                borderRadius: 10,
                border: 'none',
                background: 'linear-gradient(135deg, #22C55E, #16A34A)',
                color: '#000',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              Creer mon compte gratuit
              <Icon name="arrow" size={16} stroke={2.2} color="#000" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
