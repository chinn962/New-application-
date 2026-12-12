import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, RotateCcw } from 'lucide-react';
import {
  AmbientBackdrop,
  FloatingParticles,
  GOODBYE_PALETTE,
  STAGE_PALETTES,
  SlowGlow,
  SoftFocusCircle,
  TypewriterText,
} from './components/StageVisuals';

/**
 * Edit all copy, names, and links here in one place.
 */
export const STORY_CONFIG = {
  appTitle: 'Not About The Face',
  recipientName: 'Sakshi', // Recipient's name
  myName: 'Your Name', // Replace with your name
  myInstagramUsername: 'your_instagram_username', // Replace with your Instagram username

  stages: {
    intro: {
      greetingPrefix: 'Hi',
      lead: 'I made this small page for you.',
      subtext: 'It takes one minute.',
    },
    honestStart: {
      label: 'The honest start',
      heading: "I don't know your face.",
      lines: [
        "I don't know your story.",
        'I only saw a name and a little profile.',
      ],
    },
    notLookedFor: {
      label: "What I didn't look for",
      lines: [
        'Not your looks.',
        'Not your popularity.',
        'Not a perfect list of qualities.',
      ],
    },
    whyIStopped: {
      label: 'Why I stopped anyway',
      mainReason:
        'Your profile felt calm and real — quiet, unhurried, and not trying too hard.',
    },
    beyondQualities: {
      label: 'Beyond qualities',
      heading: "Qualities can be listed. Connections can't.",
      body: "I'd rather find out who you are by talking, not by guessing.",
    },
    whoIAm: {
      label: 'Who I am',
      line1:
        "I'm {myName} — a developer who builds little things for fun.",
      line2:
        'Nothing loud or rehearsed — just someone honest and respectful.',
    },
    final: {
      label: 'No pressure',
      heading: 'No pressure.',
      body: 'If you feel like it, say hi 🙂',
      instagramButtonLabel: 'Say hi on Instagram',
      maybeLaterLabel: 'Maybe later',
    },
  },

  goodbye: {
    heading: 'Totally fine.',
    body: 'Have a lovely day 🌙',
    readAgainLabel: 'Start over',
  },

  navigation: {
    backLabel: 'Back',
    nextLabel: 'Next',
  },
} as const;

const TOTAL_STAGES = 7;

const STAGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isGoodbye, setIsGoodbye] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activePalette = isGoodbye
    ? GOODBYE_PALETTE
    : STAGE_PALETTES[stage] ?? STAGE_PALETTES[0];
  const isLightSurface = activePalette.isLightSurface;

  const goNext = useCallback(() => {
    if (isGoodbye) return;
    if (stage < TOTAL_STAGES - 1) {
      setDirection(1);
      setStage((prev) => Math.min(prev + 1, TOTAL_STAGES - 1));
    }
  }, [isGoodbye, stage]);

  const goBack = useCallback(() => {
    if (isGoodbye) {
      setDirection(-1);
      setIsGoodbye(false);
      return;
    }
    if (stage > 0) {
      setDirection(-1);
      setStage((prev) => Math.max(prev - 1, 0));
    }
  }, [isGoodbye, stage]);

  const goToStage = useCallback(
    (targetIndex: number) => {
      if (targetIndex < 0 || targetIndex >= TOTAL_STAGES) return;
      if (isGoodbye) {
        setIsGoodbye(false);
        setDirection(-1);
        setStage(targetIndex);
        return;
      }
      if (targetIndex === stage) return;
      setDirection(targetIndex > stage ? 1 : -1);
      setStage(targetIndex);
    },
    [isGoodbye, stage]
  );

  const handleRestart = useCallback(() => {
    setDirection(-1);
    setIsGoodbye(false);
    setStage(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goBack]);

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 56 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX < 0) {
        goNext();
      } else {
        goBack();
      }
    }
  };

  const stageVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : dir * 28,
      y: prefersReducedMotion ? 0 : 8,
    }),
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.2 : 0.62,
        ease: STAGE_EASE,
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : -dir * 24,
      y: prefersReducedMotion ? 0 : -6,
      transition: {
        duration: prefersReducedMotion ? 0.15 : 0.36,
        ease: STAGE_EASE,
      },
    }),
  };

  const instagramHref = `https://ig.me/m/${encodeURIComponent(
    STORY_CONFIG.myInstagramUsername
  )}`;

  const whoIAmLine1 = STORY_CONFIG.stages.whoIAm.line1.replace(
    '{myName}',
    STORY_CONFIG.myName
  );

  // Surface-adaptive tokens ensuring >= 4.5:1 contrast across the dark-to-pastel arc
  const primaryText = isLightSurface ? 'text-[#1e1726]' : 'text-[#f8f5f9]';
  const secondaryText = isLightSurface ? 'text-[#483b56]' : 'text-[#ddd4e4]';
  const mutedText = isLightSurface ? 'text-[#665675]' : 'text-[#b4a7c2]';
  const glassCardClass = isLightSurface
    ? 'bg-white/60 border-white/80 shadow-[0_24px_64px_-28px_rgba(44,28,58,0.16)]'
    : stage === 4
      ? 'bg-[#1a1326]/38 border-white/20 shadow-[0_24px_64px_-28px_rgba(12,8,20,0.45)]'
      : 'bg-white/[0.06] border-white/[0.13] shadow-[0_24px_64px_-28px_rgba(6,5,14,0.55)]';
  const dividerClass = isLightSurface ? 'border-[#1e1726]/10' : 'border-white/10';
  const focusRingClass = isLightSurface
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2138] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2e2e4]'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151225]';

  const canGoBack = isGoodbye || stage > 0;
  const formattedIndex = `${String(stage + 1).padStart(2, '0')} / ${String(
    TOTAL_STAGES
  ).padStart(2, '0')}`;

  return (
    <div
      className={`relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden transition-colors duration-700 ${primaryText}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AmbientBackdrop activeStage={stage} isGoodbye={isGoodbye} />

      {/* Stage-specific ambient layers */}
      {!isGoodbye && stage === 0 && <SlowGlow />}
      {!isGoodbye && stage === 4 && <FloatingParticles />}

      {/* Minimal Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-3xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex w-20 items-center justify-start">
          {canGoBack ? (
            <button
              type="button"
              onClick={goBack}
              aria-label={STORY_CONFIG.navigation.backLabel}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-normal whitespace-nowrap shrink-0 transition-colors duration-200 ${mutedText} ${
                isLightSurface
                  ? 'hover:bg-black/[0.05] hover:text-[#1e1726]'
                  : 'hover:bg-white/[0.08] hover:text-white'
              } ${focusRingClass}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{STORY_CONFIG.navigation.backLabel}</span>
            </button>
          ) : (
            <span className="inline-block h-[44px]" aria-hidden="true" />
          )}
        </div>

        <span
          className={`font-serif text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors duration-700 ${mutedText}`}
        >
          {STORY_CONFIG.appTitle}
        </span>

        <div className="flex w-20 items-center justify-end">
          {!isGoodbye && (
            <span
              className={`text-xs font-light tabular-nums tracking-wider whitespace-nowrap shrink-0 transition-colors duration-700 ${mutedText}`}
              aria-label={`Stage ${stage + 1} of ${TOTAL_STAGES}`}
            >
              {formattedIndex}
            </span>
          )}
        </div>
      </header>

      {/* Full-Screen Story Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-5 py-6 sm:px-8">
        <AnimatePresence mode="wait" custom={direction}>
          {isGoodbye ? (
            <motion.section
              key="goodbye"
              custom={direction}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              aria-live="polite"
              className={`w-full max-w-lg rounded-3xl border px-7 py-11 text-center backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
            >
              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#f8f5f9] sm:text-4xl">
                {STORY_CONFIG.goodbye.heading}
              </h1>
              <p className="mt-4 text-lg font-light leading-relaxed text-[#ddd4e4] sm:text-xl">
                {STORY_CONFIG.goodbye.body}
              </p>

              <div className="mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={handleRestart}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-normal text-[#ddd4e4] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-white/[0.12] hover:text-white active:scale-[0.98] ${focusRingClass}`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORY_CONFIG.goodbye.readAgainLabel}</span>
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key={`stage-${stage}`}
              custom={direction}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              aria-live="polite"
              className="w-full"
            >
              {/* Stage 1: Intro — dark, minimal, breathing slow glow */}
              {stage === 0 && (
                <div className="mx-auto max-w-lg px-2 py-8 text-center">
                  <motion.h1
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, ease: STAGE_EASE }}
                    className="font-serif text-4xl font-normal tracking-tight text-[#f8f5f9] sm:text-5xl md:text-[3.4rem]"
                  >
                    {STORY_CONFIG.stages.intro.greetingPrefix}{' '}
                    {STORY_CONFIG.recipientName}.
                  </motion.h1>

                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28, ease: STAGE_EASE }}
                    className="mt-6 text-lg font-light leading-relaxed text-[#e3dbe9] sm:text-xl"
                  >
                    {STORY_CONFIG.stages.intro.lead}
                  </motion.p>

                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.56, ease: STAGE_EASE }}
                    className="mt-3 text-base font-light text-[#b5a9c4] sm:text-lg"
                  >
                    {STORY_CONFIG.stages.intro.subtext}
                  </motion.p>
                </div>
              )}

              {/* Stage 2: The honest start — soft-focus abstract circle */}
              {stage === 1 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-10 text-center backdrop-blur-xl sm:px-11 sm:py-12 ${glassCardClass}`}
                >
                  <p className={`mb-6 text-xs font-normal tracking-[0.14em] ${mutedText}`}>
                    {STORY_CONFIG.stages.honestStart.label}
                  </p>

                  <SoftFocusCircle />

                  <h1 className="font-serif text-3xl font-normal leading-snug tracking-tight sm:text-4xl">
                    {STORY_CONFIG.stages.honestStart.heading}
                  </h1>

                  <div className={`mt-5 space-y-2.5 text-base font-light leading-relaxed sm:text-lg ${secondaryText}`}>
                    {STORY_CONFIG.stages.honestStart.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Stage 3: What I didn't look for — 3 lines fading in one by one */}
              {stage === 2 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-10 backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
                >
                  <p className={`mb-8 text-center text-xs font-normal tracking-[0.14em] ${mutedText}`}>
                    {STORY_CONFIG.stages.notLookedFor.label}
                  </p>

                  <ul className="space-y-6 text-center sm:space-y-7">
                    {STORY_CONFIG.stages.notLookedFor.lines.map((line, index) => (
                      <motion.li
                        key={line}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 12 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.72,
                          delay: prefersReducedMotion ? 0 : 0.25 + index * 0.65,
                          ease: STAGE_EASE,
                        }}
                        className={`font-serif text-2xl font-normal leading-snug tracking-tight sm:text-3xl ${
                          index < STORY_CONFIG.stages.notLookedFor.lines.length - 1
                            ? `border-b pb-6 sm:pb-7 ${dividerClass}`
                            : ''
                        }`}
                      >
                        {line}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Stage 4: Why I stopped anyway — typewriter animation */}
              {stage === 3 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-11 text-center backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
                >
                  <p className={`mb-7 text-xs font-normal tracking-[0.14em] ${mutedText}`}>
                    {STORY_CONFIG.stages.whyIStopped.label}
                  </p>

                  <TypewriterText
                    text={STORY_CONFIG.stages.whyIStopped.mainReason}
                    className="font-serif text-2xl font-normal italic leading-[1.55] tracking-tight text-[#faf6fc] sm:text-3xl sm:leading-[1.55]"
                  />
                </div>
              )}

              {/* Stage 5: Beyond qualities — gentle floating particles */}
              {stage === 4 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-11 text-center backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
                >
                  <p className={`mb-6 text-xs font-normal tracking-[0.14em] ${mutedText}`}>
                    {STORY_CONFIG.stages.beyondQualities.label}
                  </p>

                  <h1 className="font-serif text-3xl font-normal leading-snug tracking-tight text-white sm:text-4xl">
                    {STORY_CONFIG.stages.beyondQualities.heading}
                  </h1>

                  <p className="mt-6 text-base font-light leading-relaxed text-[#efe6f2] sm:text-lg">
                    {STORY_CONFIG.stages.beyondQualities.body}
                  </p>
                </div>
              )}

              {/* Stage 6: Who I am — 2 warm, honest lines on soft pastel */}
              {stage === 5 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-11 text-center backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
                >
                  <p className={`mb-7 text-xs font-normal tracking-[0.14em] ${mutedText}`}>
                    {STORY_CONFIG.stages.whoIAm.label}
                  </p>

                  <h1 className="font-serif text-2xl font-medium leading-relaxed tracking-tight text-[#1e1726] sm:text-3xl">
                    {whoIAmLine1}
                  </h1>

                  <p className="mt-5 text-base font-normal leading-relaxed text-[#483b56] sm:text-lg">
                    {STORY_CONFIG.stages.whoIAm.line2}
                  </p>
                </div>
              )}

              {/* Stage 7: Final — Instagram link + Maybe later */}
              {stage === 6 && (
                <div
                  className={`mx-auto w-full max-w-lg rounded-3xl border px-7 py-11 text-center backdrop-blur-xl sm:px-12 sm:py-14 ${glassCardClass}`}
                >
                  <h1 className="font-serif text-3xl font-medium tracking-tight text-[#1e1726] sm:text-4xl">
                    {STORY_CONFIG.stages.final.heading}
                  </h1>

                  <p className="mt-4 text-lg font-normal leading-relaxed text-[#483b56] sm:text-xl">
                    {STORY_CONFIG.stages.final.body}
                  </p>

                  <div className="mt-9 flex flex-col items-center gap-3.5">
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[50px] w-full max-w-xs items-center justify-center gap-2.5 rounded-full bg-[#241b2f] px-7 py-3 text-sm font-medium text-[#fdf9fc] shadow-[0_14px_32px_-12px_rgba(36,27,47,0.45)] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#322641] active:scale-[0.98] sm:text-base ${focusRingClass}`}
                    >
                      <span>{STORY_CONFIG.stages.final.instagramButtonLabel}</span>
                      <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setDirection(1);
                        setIsGoodbye(true);
                      }}
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-normal text-[#5c4d6b] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-black/[0.05] hover:text-[#1e1726] active:scale-[0.98] ${focusRingClass}`}
                    >
                      {STORY_CONFIG.stages.final.maybeLaterLabel}
                    </button>
                  </div>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Thumb-Zone Navigation & Dot Progress Indicator */}
      <footer className="relative z-20 mx-auto flex w-full max-w-xl flex-col items-center gap-5 px-5 pb-7 pt-2 sm:px-8 sm:pb-9">
        {!isGoodbye && stage < TOTAL_STAGES - 1 && (
          <button
            type="button"
            onClick={goNext}
            className={`inline-flex min-h-[50px] min-w-[168px] items-center justify-center gap-2.5 rounded-full border px-8 py-3 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-200 active:scale-[0.98] sm:text-base ${
              isLightSurface
                ? 'border-[#241b2f]/15 bg-[#241b2f] text-[#fdf9fc] shadow-[0_12px_30px_-12px_rgba(36,27,47,0.38)] hover:bg-[#332642]'
                : 'border-white/20 bg-white/[0.12] text-[#faf6fc] shadow-[0_12px_32px_-12px_rgba(6,5,14,0.45)] hover:bg-white/[0.19]'
            } ${focusRingClass}`}
          >
            <span>{STORY_CONFIG.navigation.nextLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {/* Dot progress indicator */}
        {!isGoodbye && (
          <nav
            aria-label="Story progress"
            className="flex items-center justify-center"
          >
            {STAGE_PALETTES.map((item, index) => {
              const isCurrent = index === stage;
              const isVisited = index < stage;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToStage(index)}
                  aria-label={`Go to stage ${index + 1} of ${TOTAL_STAGES}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`group flex min-h-[44px] min-w-[36px] items-center justify-center rounded-full sm:min-w-[44px] ${focusRingClass}`}
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? isLightSurface
                          ? 'w-6 bg-[#241b2f]'
                          : 'w-6 bg-[#f7eef9]'
                        : isVisited
                          ? isLightSurface
                            ? 'w-2 bg-[#241b2f]/45 group-hover:bg-[#241b2f]/75'
                            : 'w-2 bg-white/45 group-hover:bg-white/75'
                          : isLightSurface
                            ? 'w-2 bg-[#241b2f]/20 group-hover:bg-[#241b2f]/45'
                            : 'w-2 bg-white/20 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        )}
      </footer>
    </div>
  );
}
