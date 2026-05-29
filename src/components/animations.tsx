import { ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useSpring,
  useTransform,
  useMotionValue,
  Variants,
} from "framer-motion";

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
// Shared easing
// ---------------------------------------------------------------------------

const smoothEase: [number, number, number, number] = [0.25, 0.4, 0.25, 1];

// ---------------------------------------------------------------------------
// 1. FadeIn
// ---------------------------------------------------------------------------

interface FadeInProps {
  delay?: number;
  duration?: number;
  y?: number;
  children: ReactNode;
}

export function FadeIn({
  delay = 0,
  duration = 0.6,
  y = 30,
  children,
}: FadeInProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduced ? 0 : delay,
        duration: reduced ? 0 : duration,
        ease: smoothEase,
      }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 2. StaggerContainer
// ---------------------------------------------------------------------------

interface StaggerContainerProps {
  staggerDelay?: number;
  children: ReactNode;
}

const staggerContainerVariants = (
  staggerDelay: number,
  reduced: boolean
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: reduced ? 0 : staggerDelay,
    },
  },
});

export function StaggerContainer({
  staggerDelay = 0.1,
  children,
}: StaggerContainerProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      variants={staggerContainerVariants(staggerDelay, reduced)}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 3. StaggerItem
// ---------------------------------------------------------------------------

interface StaggerItemProps {
  children: ReactNode;
}

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: smoothEase },
  },
};

const staggerItemReducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

export function StaggerItem({ children }: StaggerItemProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div variants={reduced ? staggerItemReducedVariants : staggerItemVariants}>
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 4. ScaleIn
// ---------------------------------------------------------------------------

interface ScaleInProps {
  delay?: number;
  children: ReactNode;
}

export function ScaleIn({ delay = 0, children }: ScaleInProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: reduced ? 0 : delay,
        duration: reduced ? 0 : 0.6,
        ease: smoothEase,
      }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 5. SlideIn
// ---------------------------------------------------------------------------

type SlideDirection = "left" | "right" | "top" | "bottom";

interface SlideInProps {
  direction?: SlideDirection;
  delay?: number;
  children: ReactNode;
}

function getSlideOffset(direction: SlideDirection): { x?: number; y?: number } {
  switch (direction) {
    case "left":
      return { x: -60 };
    case "right":
      return { x: 60 };
    case "top":
      return { y: -60 };
    case "bottom":
      return { y: 60 };
  }
}

export function SlideIn({
  direction = "left",
  delay = 0,
  children,
}: SlideInProps) {
  const reduced = usePrefersReducedMotion();
  const offset = reduced ? {} : getSlideOffset(direction);

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        delay: reduced ? 0 : delay,
        duration: reduced ? 0 : 0.7,
        ease: smoothEase,
      }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 6. AnimatedCounter
// ---------------------------------------------------------------------------

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({
  value,
  duration = 1.5,
  suffix = "",
  prefix = "",
}: AnimatedCounterProps) {
  const reduced = usePrefersReducedMotion();
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, {
    duration: reduced ? 0 : duration * 1000,
    bounce: 0,
  });
  const display = useTransform(spring, (v) => Math.round(v));
  const [displayValue, setDisplayValue] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setDisplayValue(value);
      return;
    }
    motionVal.set(value);
  }, [value, motionVal, reduced]);

  useEffect(() => {
    if (reduced) return;
    const unsubscribe = display.on("change", (v) => setDisplayValue(v));
    return unsubscribe;
  }, [display, reduced]);

  return (
    <span>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

// ---------------------------------------------------------------------------
// 7. FloatingOrbs
// ---------------------------------------------------------------------------

const orbData = [
  {
    size: 300,
    color: "rgba(99, 102, 241, 0.15)",
    x: "10%",
    y: "20%",
    animateX: [0, 40, -20, 0],
    animateY: [0, -30, 20, 0],
    duration: 18,
  },
  {
    size: 250,
    color: "rgba(236, 72, 153, 0.12)",
    x: "60%",
    y: "10%",
    animateX: [0, -30, 20, 0],
    animateY: [0, 40, -20, 0],
    duration: 22,
  },
  {
    size: 200,
    color: "rgba(16, 185, 129, 0.1)",
    x: "30%",
    y: "60%",
    animateX: [0, 20, -40, 0],
    animateY: [0, -20, 30, 0],
    duration: 20,
  },
  {
    size: 180,
    color: "rgba(245, 158, 11, 0.08)",
    x: "75%",
    y: "55%",
    animateX: [0, -20, 30, 0],
    animateY: [0, 20, -30, 0],
    duration: 24,
  },
];

export function FloatingOrbs() {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {orbData.map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            filter: "blur(80px)",
            left: orb.x,
            top: orb.y,
          }}
          animate={
            reduced
              ? {}
              : {
                  x: orb.animateX,
                  y: orb.animateY,
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: orb.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. AnimatedGradient
// ---------------------------------------------------------------------------

interface AnimatedGradientProps {
  colors?: string[];
  className?: string;
}

export function AnimatedGradient({
  colors = ["#4f46e5", "#7c3aed", "#ec4899", "#4f46e5"],
  className = "",
}: AnimatedGradientProps) {
  const reduced = usePrefersReducedMotion();

  const gradientString = `linear-gradient(135deg, ${colors.join(", ")})`;

  return (
    <motion.div
      className={className}
      style={{
        background: gradientString,
        backgroundSize: "300% 300%",
      }}
      animate={
        reduced
          ? {}
          : {
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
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
  );
}

// ---------------------------------------------------------------------------
// 9. PageTransition
// ---------------------------------------------------------------------------

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : -16 }}
        transition={{
          duration: reduced ? 0 : 0.5,
          ease: smoothEase,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------
// 10. ScrollReveal
// ---------------------------------------------------------------------------

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: SlideDirection;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction,
}: ScrollRevealProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const offset = direction && !reduced ? getSlideOffset(direction) : {};

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduced ? 0 : 30, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{
        delay: reduced ? 0 : delay,
        duration: reduced ? 0 : 0.7,
        ease: smoothEase,
      }}
    >
      {children}
    </motion.div>
  );
}
