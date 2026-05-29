/* eslint-disable react-hooks/purity */
import { ReactNode, useEffect, useRef, useState, useMemo, CSSProperties } from "react";
import { motion, useInView } from "framer-motion";

// ---------------------------------------------------------------------------
// Reduced motion detection
// ---------------------------------------------------------------------------

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

// ---------------------------------------------------------------------------
// Color palette
// ---------------------------------------------------------------------------

const colors = {
  green: "#22C55E",
  blue: "#3B82F6",
  orange: "#F97316",
  bgDark: "#0B0B0C",
  bgMid: "#0F0F11",
  bgLight: "#141418",
};

// ---------------------------------------------------------------------------
// 1. AnimatedGridBackground
// ---------------------------------------------------------------------------

export function AnimatedGridBackground() {
  const reduced = usePrefersReducedMotion();

  const gridStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: 0,
  };

  const gridLineStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    backgroundImage: `
      linear-gradient(to right, rgba(34, 197, 94, 0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(34, 197, 94, 0.06) 1px, transparent 1px)
    `,
    backgroundSize: "60px 60px",
  };

  const glowStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    backgroundImage: `
      linear-gradient(to right, rgba(34, 197, 94, 0.15) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(59, 130, 246, 0.12) 1px, transparent 1px)
    `,
    backgroundSize: "60px 60px",
    maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, black, transparent)",
    WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, black, transparent)",
  };

  return (
    <div style={gridStyle}>
      <div style={gridLineStyle} />
      <motion.div
        style={glowStyle}
        initial={{ opacity: 0 }}
        animate={
          reduced
            ? { opacity: 0.4 }
            : {
                opacity: [0, 0.6, 0.3, 0.7, 0.4],
                scale: [1, 1.02, 0.98, 1.01, 1],
              }
        }
        transition={
          reduced
            ? undefined
            : {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />
      {!reduced && (
        <motion.div
          style={{
            position: "absolute",
            width: "200%",
            height: "2px",
            top: "50%",
            left: "-50%",
            background: `linear-gradient(90deg, transparent, ${colors.green}33, ${colors.blue}33, transparent)`,
            filter: "blur(1px)",
          }}
          animate={{
            top: ["0%", "100%"],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. BackgroundBeams
// ---------------------------------------------------------------------------

export function BackgroundBeams() {
  const reduced = usePrefersReducedMotion();

  const beams = [
    { angle: -35, color: colors.green, delay: 0 },
    { angle: -15, color: colors.blue, delay: 1.5 },
    { angle: 10, color: colors.orange, delay: 3 },
    { angle: 30, color: colors.green, delay: 4.5 },
  ];

  const containerStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: 0,
  };

  return (
    <div style={containerStyle}>
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
        }}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {beams.map((beam, i) => (
            <linearGradient
              key={`grad-${i}`}
              id={`beam-gradient-${i}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={beam.color} stopOpacity="0" />
              <stop offset="50%" stopColor={beam.color} stopOpacity="0.12" />
              <stop offset="100%" stopColor={beam.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {beams.map((beam, i) => {
          const originX = 500;
          const originY = 0;
          const rad = (beam.angle * Math.PI) / 180;
          const length = 1400;
          const endX = originX + Math.sin(rad) * length;
          const endY = originY + Math.cos(rad) * length;

          return (
            <motion.path
              key={i}
              d={`M ${originX} ${originY} L ${endX} ${endY}`}
              stroke={`url(#beam-gradient-${i})`}
              strokeWidth="2.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                reduced
                  ? { pathLength: 1, opacity: 0.3 }
                  : {
                      pathLength: [0, 1, 1, 0],
                      opacity: [0, 0.6, 0.6, 0],
                    }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 5,
                      delay: beam.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          );
        })}
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Marquee
// ---------------------------------------------------------------------------

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
}

export function Marquee({
  children,
  speed = 30,
  direction = "left",
  pauseOnHover = false,
}: MarqueeProps) {
  const reduced = usePrefersReducedMotion();

  const animationDuration = reduced ? 0 : speed;
  const animationDirection = direction === "left" ? "normal" : "reverse";

  const keyframes = `
    @keyframes marquee-scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
  `;

  const containerStyle: CSSProperties = {
    overflow: "hidden",
    width: "100%",
    position: "relative",
  };

  const trackStyle: CSSProperties = {
    display: "flex",
    width: "fit-content",
    animation: reduced
      ? "none"
      : `marquee-scroll ${animationDuration}s linear infinite`,
    animationDirection,
  };

  const hoverStyle = pauseOnHover
    ? `
    .marquee-track:hover {
      animation-play-state: paused !important;
    }
  `
    : "";

  return (
    <div style={containerStyle}>
      <style>{keyframes}{hoverStyle}</style>
      <div className="marquee-track" style={trackStyle}>
        <div style={{ display: "flex", flexShrink: 0 }}>{children}</div>
        <div style={{ display: "flex", flexShrink: 0 }} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. GlowingBorder
// ---------------------------------------------------------------------------

interface GlowingBorderProps {
  children: ReactNode;
  className?: string;
}

export function GlowingBorder({ children, className }: GlowingBorderProps) {
  const reduced = usePrefersReducedMotion();

  const keyframes = `
    @keyframes glowing-border-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  const outerStyle: CSSProperties = {
    position: "relative",
    borderRadius: "12px",
    padding: "1px",
    overflow: "hidden",
  };

  const spinnerStyle: CSSProperties = {
    position: "absolute",
    inset: "-50%",
    background: `conic-gradient(from 0deg, transparent, ${colors.green}, ${colors.blue}, ${colors.orange}, transparent)`,
    animation: reduced ? "none" : "glowing-border-spin 4s linear infinite",
    opacity: 0.6,
  };

  const innerStyle: CSSProperties = {
    position: "relative",
    borderRadius: "11px",
    background: "var(--card)",
    zIndex: 1,
  };

  return (
    <div className={className} style={outerStyle}>
      <style>{keyframes}</style>
      <div style={spinnerStyle} />
      <div style={innerStyle}>{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. SpotlightCard
// ---------------------------------------------------------------------------

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const reduced = usePrefersReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  const cardStyle: CSSProperties = {
    position: "relative",
    borderRadius: "12px",
    background: "var(--card)",
    border: `1px solid var(--border)`,
    overflow: "hidden",
    transition: "border-color 0.3s ease",
    borderColor: isHovering ? "rgba(34, 197, 94, 0.2)" : "var(--border)",
  };

  const spotlightStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    opacity: isHovering && !reduced ? 1 : 0,
    transition: "opacity 0.3s ease",
    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(34, 197, 94, 0.08), transparent 40%)`,
    zIndex: 0,
  };

  const contentStyle: CSSProperties = {
    position: "relative",
    zIndex: 1,
  };

  return (
    <div
      ref={containerRef}
      className={className}
      style={cardStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div style={spotlightStyle} />
      <div style={contentStyle}>{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. TextReveal
// ---------------------------------------------------------------------------

interface TextRevealProps {
  text: string;
  className?: string;
}

export function TextReveal({ text, className }: TextRevealProps) {
  const reduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const words = text.split(" ");

  const containerStyle: CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.3em",
  };

  return (
    <div ref={containerRef} className={className} style={containerStyle}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          style={{ display: "inline-block" }}
          initial={{ opacity: 0, y: reduced ? 0 : 12, filter: reduced ? "none" : "blur(4px)" }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: reduced ? 0 : 12, filter: reduced ? "none" : "blur(4px)" }
          }
          transition={
            reduced
              ? { duration: 0 }
              : {
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.25, 0.4, 0.25, 1],
                }
          }
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. NumberTicker
// ---------------------------------------------------------------------------

interface NumberTickerProps {
  value: number;
  className?: string;
}

function SingleDigitTicker({ digit, reduced }: { digit: string; reduced: boolean }) {
  const isNumber = /\d/.test(digit);

  if (!isNumber) {
    return <span style={{ display: "inline-block" }}>{digit}</span>;
  }

  const numericValue = parseInt(digit, 10);

  const containerStyle: CSSProperties = {
    display: "inline-block",
    height: "1em",
    overflow: "hidden",
    position: "relative",
    verticalAlign: "bottom",
  };

  const stripStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    lineHeight: "1em",
  };

  return (
    <span style={containerStyle}>
      <motion.span
        style={stripStyle}
        initial={{ y: reduced ? `${-numericValue}em` : "0em" }}
        animate={{ y: `${-numericValue}em` }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 100,
                damping: 20,
                mass: 0.8,
              }
        }
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span
            key={n}
            style={{
              display: "block",
              height: "1em",
              lineHeight: "1em",
              textAlign: "center",
            }}
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function NumberTicker({ value, className }: NumberTickerProps) {
  const reduced = usePrefersReducedMotion();
  const digits = String(value).split("");

  const containerStyle: CSSProperties = {
    display: "inline-flex",
    overflow: "hidden",
  };

  return (
    <span className={className} style={containerStyle}>
      {digits.map((digit, i) => (
        <SingleDigitTicker key={`${i}-${digit}`} digit={digit} reduced={reduced} />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// 8. Meteors
// ---------------------------------------------------------------------------

interface MeteorData {
  id: number;
  left: string;
  top: string;
  delay: number;
  duration: number;
  size: number;
}

export function Meteors() {
  const reduced = usePrefersReducedMotion();

  const meteors = useMemo<MeteorData[]>(() => {
    const count = 10;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 40 - 20}%`,
      delay: Math.random() * 6,
      duration: 2 + Math.random() * 3,
      size: 1 + Math.random() * 1.5,
    }));
  }, []);

  const containerStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 0,
  };

  if (reduced) {
    return <div style={containerStyle} />;
  }

  return (
    <div style={containerStyle}>
      {meteors.map((meteor) => {
        const meteorStyle: CSSProperties = {
          position: "absolute",
          left: meteor.left,
          top: meteor.top,
          width: `${meteor.size}px`,
          height: `${meteor.size}px`,
          borderRadius: "50%",
          background: colors.green,
          boxShadow: `0 0 2px 1px ${colors.green}88, -30px 0px 20px 1px ${colors.green}22, -60px 0px 40px 0px ${colors.blue}11`,
          transform: "rotate(215deg)",
        };

        return (
          <motion.div
            key={meteor.id}
            style={meteorStyle}
            initial={{
              x: 0,
              y: 0,
              opacity: 0,
            }}
            animate={{
              x: [0, 300, 600],
              y: [0, 200, 400],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: meteor.duration,
              delay: meteor.delay,
              repeat: Infinity,
              repeatDelay: Math.random() * 4 + 2,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
