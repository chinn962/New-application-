import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface StagePalette {
  id: string;
  gradient: string;
  accentOrb: string;
  isLightSurface: boolean;
}

export const STAGE_PALETTES: StagePalette[] = [
  {
    id: 'intro',
    gradient: 'radial-gradient(circle at 50% 42%, #19152a 0%, #0d0c18 52%, #08080f 100%)',
    accentOrb: 'radial-gradient(circle, rgba(196, 152, 189, 0.22) 0%, rgba(124, 98, 168, 0.08) 46%, transparent 72%)',
    isLightSurface: false,
  },
  {
    id: 'honest-start',
    gradient: 'linear-gradient(160deg, #0f1021 0%, #191731 52%, #251f3f 100%)',
    accentOrb: 'radial-gradient(circle, rgba(180, 158, 214, 0.18) 0%, rgba(132, 108, 178, 0.07) 50%, transparent 72%)',
    isLightSurface: false,
  },
  {
    id: 'not-looked-for',
    gradient: 'linear-gradient(165deg, #17152c 0%, #27203e 54%, #3c2c52 100%)',
    accentOrb: 'radial-gradient(circle, rgba(212, 164, 198, 0.18) 0%, rgba(145, 110, 175, 0.06) 52%, transparent 74%)',
    isLightSurface: false,
  },
  {
    id: 'why-i-stopped',
    gradient: 'linear-gradient(160deg, #271e3b 0%, #483355 54%, #6f4e6d 100%)',
    accentOrb: 'radial-gradient(circle, rgba(235, 184, 206, 0.24) 0%, rgba(176, 126, 166, 0.08) 52%, transparent 74%)',
    isLightSurface: false,
  },
  {
    id: 'beyond-qualities',
    gradient: 'linear-gradient(160deg, #3c2e52 0%, #71547b 52%, #b088a5 100%)',
    accentOrb: 'radial-gradient(circle, rgba(250, 216, 224, 0.28) 0%, rgba(208, 162, 194, 0.1) 54%, transparent 75%)',
    isLightSurface: false,
  },
  {
    id: 'who-i-am',
    gradient: 'linear-gradient(155deg, #cbb8d4 0%, #e4cedb 52%, #f4e2e3 100%)',
    accentOrb: 'radial-gradient(circle, rgba(255, 250, 248, 0.65) 0%, rgba(232, 200, 216, 0.25) 54%, transparent 75%)',
    isLightSurface: true,
  },
  {
    id: 'final',
    gradient: 'linear-gradient(155deg, #e1d2e6 0%, #f2dfdf 52%, #fbf1ea 100%)',
    accentOrb: 'radial-gradient(circle, rgba(255, 253, 250, 0.78) 0%, rgba(244, 212, 216, 0.28) 54%, transparent 75%)',
    isLightSurface: true,
  },
];

export const GOODBYE_PALETTE: StagePalette = {
  id: 'goodbye',
  gradient: 'linear-gradient(165deg, #131123 0%, #241e3c 55%, #3b3054 100%)',
  accentOrb: 'radial-gradient(circle, rgba(226, 204, 236, 0.18) 0%, rgba(148, 128, 190, 0.06) 52%, transparent 74%)',
  isLightSurface: false,
};

interface AmbientBackdropProps {
  activeStage: number;
  isGoodbye: boolean;
}

export function AmbientBackdrop({ activeStage, isGoodbye }: AmbientBackdropProps) {
  const layers = [...STAGE_PALETTES, GOODBYE_PALETTE];
  const activeId = isGoodbye ? GOODBYE_PALETTE.id : STAGE_PALETTES[activeStage]?.id;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {layers.map((layer) => {
        const isActive = layer.id === activeId;
        return (
          <div
            key={layer.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              background: layer.gradient,
              opacity: isActive ? 1 : 0,
            }}
          />
        );
      })}

      {/* Soft ambient light dome */}
      <div
        className="absolute left-1/2 top-[38%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-1000 md:h-[46rem] md:w-[46rem]"
        style={{
          background: isGoodbye
            ? GOODBYE_PALETTE.accentOrb
            : STAGE_PALETTES[activeStage]?.accentOrb,
        }}
      />
    </div>
  );
}

export function SlowGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="animate-slow-glow absolute left-1/2 top-1/2 h-[22rem] w-[22rem] rounded-full blur-3xl sm:h-[28rem] sm:w-[28rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 168, 206, 0.24) 0%, rgba(145, 114, 196, 0.11) 45%, transparent 72%)',
        }}
      />
    </div>
  );
}

export function SoftFocusCircle() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40"
    >
      {/* Outer blurred mist */}
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 38% 36%, rgba(235, 196, 224, 0.45) 0%, rgba(164, 140, 214, 0.22) 55%, transparent 78%)',
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [0.92, 1.09, 0.92],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Soft-focus circular veil */}
      <div className="animate-soft-focus relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-2xl sm:h-32 sm:w-32">
        <div
          className="animate-soft-drift absolute -left-3 -top-3 h-20 w-20 rounded-full blur-xl"
          style={{
            background:
              'radial-gradient(circle, rgba(246, 205, 224, 0.58) 0%, rgba(188, 152, 218, 0.18) 65%, transparent 100%)',
          }}
        />
        <div
          className="animate-soft-drift absolute -bottom-4 -right-3 h-20 w-20 rounded-full blur-xl"
          style={{
            animationDelay: '-3.5s',
            background:
              'radial-gradient(circle, rgba(165, 178, 232, 0.48) 0%, rgba(120, 108, 185, 0.15) 68%, transparent 100%)',
          }}
        />
        <div className="relative h-12 w-12 rounded-full bg-white/20 blur-md" />
      </div>

      {/* Subtle delicate outer ring */}
      <motion.div
        className="absolute inset-2 rounded-full border border-white/10"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.25, 0.5, 0.25],
              }
        }
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
}

export function TypewriterText({
  text,
  speedMs = 34,
  startDelayMs = 340,
  className = '',
}: TypewriterTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(prefersReducedMotion ? text.length : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      return;
    }

    setVisibleCount(0);
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeNext = (index: number) => {
      if (cancelled || index >= text.length) return;
      const char = text[index];
      const pauseBoost =
        char === '.' || char === '—' ? 210 : char === ',' ? 110 : 0;

      timeoutId = setTimeout(() => {
        if (cancelled) return;
        setVisibleCount(index + 1);
        typeNext(index + 1);
      }, speedMs + pauseBoost);
    };

    timeoutId = setTimeout(() => {
      typeNext(0);
    }, startDelayMs);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [text, speedMs, startDelayMs, prefersReducedMotion]);

  const isDone = visibleCount >= text.length;

  return (
    <div
      className={`relative cursor-pointer ${className}`}
      onClick={() => setVisibleCount(text.length)}
      aria-label={text}
    >
      {/* Invisible full-length text reserves exact height so the card never jumps */}
      <span aria-hidden="true" className="invisible block select-none">
        {text}
      </span>

      <span aria-hidden="true" className="absolute inset-0 block">
        {text.slice(0, visibleCount)}
        {!prefersReducedMotion && (
          <span
            className={`ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] rounded-full bg-rose-200/90 ${
              isDone ? 'animate-caret' : 'opacity-95'
            }`}
          />
        )}
      </span>
    </div>
  );
}

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  opacity: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '12%', top: '82%', size: 3, driftX: 16, driftY: -120, duration: 9.5, delay: 0, opacity: 0.45 },
  { id: 2, left: '22%', top: '68%', size: 4, driftX: -14, driftY: -140, duration: 11.2, delay: 1.1, opacity: 0.35 },
  { id: 3, left: '34%', top: '88%', size: 2.5, driftX: 20, driftY: -135, duration: 8.8, delay: 0.4, opacity: 0.5 },
  { id: 4, left: '46%', top: '76%', size: 4.5, driftX: -18, driftY: -150, duration: 12.4, delay: 2.0, opacity: 0.32 },
  { id: 5, left: '58%', top: '86%', size: 3, driftX: 12, driftY: -128, duration: 9.8, delay: 0.8, opacity: 0.46 },
  { id: 6, left: '70%', top: '72%', size: 3.5, driftX: -22, driftY: -145, duration: 10.6, delay: 1.7, opacity: 0.4 },
  { id: 7, left: '82%', top: '84%', size: 2.5, driftX: 15, driftY: -130, duration: 9.2, delay: 0.3, opacity: 0.48 },
  { id: 8, left: '18%', top: '42%', size: 3, driftX: 18, driftY: -95, duration: 10.4, delay: 2.6, opacity: 0.36 },
  { id: 9, left: '29%', top: '34%', size: 2, driftX: -12, driftY: -88, duration: 8.6, delay: 1.4, opacity: 0.44 },
  { id: 10, left: '64%', top: '38%', size: 3.5, driftX: 14, driftY: -102, duration: 11.5, delay: 0.9, opacity: 0.34 },
  { id: 11, left: '78%', top: '48%', size: 2.5, driftX: -16, driftY: -96, duration: 9.4, delay: 2.2, opacity: 0.42 },
  { id: 12, left: '88%', top: '62%', size: 4, driftX: -12, driftY: -118, duration: 11.8, delay: 1.5, opacity: 0.3 },
  { id: 13, left: '8%', top: '58%', size: 3.5, driftX: 20, driftY: -110, duration: 10.8, delay: 0.6, opacity: 0.38 },
  { id: 14, left: '51%', top: '28%', size: 2.5, driftX: -10, driftY: -80, duration: 9.1, delay: 2.9, opacity: 0.4 },
  { id: 15, left: '41%', top: '54%', size: 2, driftX: 14, driftY: -105, duration: 8.4, delay: 1.9, opacity: 0.45 },
  { id: 16, left: '74%', top: '24%', size: 3, driftX: -14, driftY: -78, duration: 10.2, delay: 0.2, opacity: 0.35 },
];

export function FloatingParticles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-rose-100/90 shadow-[0_0_12px_rgba(255,232,240,0.65)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            opacity: prefersReducedMotion ? particle.opacity * 0.65 : 0,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, particle.driftX, particle.driftX * 0.6],
                  y: [0, particle.driftY * 0.55, particle.driftY],
                  opacity: [0, particle.opacity, 0],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
