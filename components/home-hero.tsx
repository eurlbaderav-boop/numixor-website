"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

const IMPACT_CHARS = ["i", "m", "p", "a", "c", "t"] as const;
const LETTER_SPRING = { stiffness: 220, damping: 22, mass: 0.3 } as const;
const GLOW_SPRING = { stiffness: 180, damping: 26 } as const;

function MagneticLetter({
  char,
  isDesktop,
  reduced,
}: {
  char: string;
  isDesktop: boolean;
  reduced: boolean;
}) {
  const xMv = useMotionValue(0);
  const yMv = useMotionValue(0);
  const springX = useSpring(xMv, LETTER_SPRING);
  const springY = useSpring(yMv, LETTER_SPRING);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const RADIUS = 120;
    const MAX_X = 2.5;
    const MAX_Y = 1.5;

    const onMove = (e: MouseEvent) => {
      const el = spanRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist > RADIUS) { xMv.set(0); yMv.set(0); return; }
      const f = (1 - dist / RADIUS) ** 1.4;
      xMv.set(((e.clientX - cx) / RADIUS) * MAX_X * 2 * f);
      yMv.set(((e.clientY - cy) / RADIUS) * MAX_Y * 2 * f);
    };
    const onLeave = () => { xMv.set(0); yMv.set(0); };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktop, reduced, xMv, yMv]);

  return (
    <motion.span
      ref={spanRef}
      aria-hidden="true"
      style={{ x: springX, y: springY, display: "inline-block" }}
    >
      {char}
    </motion.span>
  );
}

function MagneticImpact({
  isDesktop,
  reduced,
}: {
  isDesktop: boolean;
  reduced: boolean;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const glowMv = useMotionValue(0);
  const glowSpring = useSpring(glowMv, GLOW_SPRING);
  const glowOpacity = useTransform(glowSpring, [0, 1], [0, 0.5]);

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const RADIUS = 140;
    const onMove = (e: MouseEvent) => {
      const el = wrapperRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      glowMv.set(Math.max(0, 1 - Math.hypot(e.clientX - cx, e.clientY - cy) / RADIUS));
    };
    const onLeave = () => glowMv.set(0);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktop, reduced, glowMv]);

  return (
    <motion.span
      ref={wrapperRef}
      className="relative inline-block"
      aria-label="impact"
    >
      {/* Persistent warm orange ambient glow behind impact */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(255,120,40,0.18) 0%, rgba(255,75,22,0.08) 50%, transparent 80%)",
          filter: "blur(10px)",
        }}
      />
      {/* Proximity glow backdrop */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-lg blur-xl"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(255,140,60,0.35) 0%, rgba(255,75,22,0.25) 55%, rgba(86,199,255,0.12) 80%, transparent 100%)",
        }}
      />
      {/* Shimmer gradient container — clips gradient to all letter text */}
      <motion.span
        className="relative bg-gradient-to-r from-[#56C7FF] via-[#7ad4ff] to-[#FF4B16] bg-clip-text text-transparent"
        style={{ backgroundSize: "200% 100%", display: "inline-block" }}
        animate={reduced ? undefined : { backgroundPosition: ["0% 0", "100% 0", "0% 0"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        {IMPACT_CHARS.map((char) => (
          <MagneticLetter key={char} char={char} isDesktop={isDesktop} reduced={reduced} />
        ))}
      </motion.span>
    </motion.span>
  );
}

const labelVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

const visualVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const exploreButtonVariants = {
  rest: { y: 0, boxShadow: "0 18px 40px rgba(86,199,255,0.18)" },
  hover: { y: -4, boxShadow: "0 24px 50px rgba(86,199,255,0.28)" },
};

const exploreArrowVariants = {
  rest: { x: 0 },
  hover: { x: 5 },
};

const productsButtonVariants = {
  rest: {
    y: 0,
    boxShadow: "0 0 0 rgba(255, 75, 22, 0)",
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  hover: {
    y: -4,
    boxShadow: "0 12px 36px rgba(255, 75, 22, 0.22)",
    borderColor: "rgba(255, 75, 22, 0.55)",
  },
};

const TITLE_SWEEP_GRADIENT =
  "linear-gradient(105deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.94) 34%, #56C7FF 44%, #7ad4ff 50%, #FF4B16 58%, #ff8a5c 64%, rgba(255,255,255,0.96) 76%, rgba(255,255,255,0.94) 100%)";

const titleSweepStyle = {
  backgroundImage: TITLE_SWEEP_GRADIENT,
  backgroundSize: "260% 100%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

function HeroTitle({
  prefersReducedMotion,
  lineDelay,
  instant,
  isDesktop,
  entryReady,
}: {
  prefersReducedMotion: boolean | null;
  lineDelay: number;
  instant: { duration: number } | undefined;
  isDesktop: boolean;
  entryReady: boolean;
}) {
  const reduced = Boolean(prefersReducedMotion);
  const [gradientSettled, setGradientSettled] = useState(reduced);

  const sweepDelay = reduced ? 0 : lineDelay + 0.2;
  const sweepDuration = reduced ? 0 : 2;

  const lineOneTransition = {
    duration: 0.9,
    ease: easeOut,
    delay: lineDelay,
    ...instant,
  };

  const lineTwoTransition = {
    duration: 0.9,
    ease: easeOut,
    delay: reduced ? 0 : lineDelay + 0.14,
    ...instant,
  };

  const sweepTransition = {
    duration: sweepDuration,
    ease: easeOut,
    delay: sweepDelay,
  };

  const showSweep = entryReady && !reduced && !gradientSettled;

  return (
    <h1 className="max-w-3xl text-5xl font-bold tracking-[-0.06em] sm:text-6xl lg:text-[78px] lg:leading-[0.92]">
      <motion.span
        className="block"
        variants={lineVariants}
        transition={lineOneTransition}
      >
        <motion.span
          className={gradientSettled ? "text-white" : "inline-block"}
          style={showSweep ? titleSweepStyle : undefined}
          animate={
            showSweep
              ? { backgroundPosition: ["120% 0", "-20% 0"] }
              : undefined
          }
          transition={sweepTransition}
        >
          Build digital systems
        </motion.span>
      </motion.span>

      <motion.span
        className="block"
        variants={lineVariants}
        transition={lineTwoTransition}
      >
        {showSweep ? (
          <motion.span
            className="inline-block"
            style={titleSweepStyle}
            animate={{ backgroundPosition: ["120% 0", "-20% 0"] }}
            transition={sweepTransition}
            onAnimationComplete={() => setGradientSettled(true)}
          >
            with impact.
          </motion.span>
        ) : (
          <span className="bg-gradient-to-r from-[#56C7FF] to-[#FF4B16] bg-clip-text text-transparent">
            with{" "}
            <MagneticImpact isDesktop={isDesktop} reduced={reduced} />
            .
          </span>
        )}
      </motion.span>
    </h1>
  );
}

export function HomeHero({ introComplete = true }: { introComplete?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const springX = useSpring(parallaxX, { stiffness: 90, damping: 22, mass: 0.4 });
  const springY = useSpring(parallaxY, { stiffness: 90, damping: 22, mass: 0.4 });

  const enableParallax = isDesktop && !prefersReducedMotion;
  const enableFloat = !prefersReducedMotion;
  const entryReady = introComplete || Boolean(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (!enableParallax || !sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      parallaxX.set(x * 18);
      parallaxY.set(y * 14);
    },
    [enableParallax, parallaxX, parallaxY],
  );

  const handleMouseLeave = useCallback(() => {
    parallaxX.set(0);
    parallaxY.set(0);
  }, [parallaxX, parallaxY]);

  const instant = prefersReducedMotion
    ? { duration: 0 }
    : undefined;

  const stagger = prefersReducedMotion ? 0 : 0.18;
  const lineDelay = prefersReducedMotion ? 0 : 0.28;

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto grid w-full max-w-[1320px] items-center gap-8 px-5 pt-16 pb-10 md:px-6 md:pt-20 md:pb-14 lg:grid-cols-[0.95fr_1.05fr] lg:pt-28 lg:pb-16"
    >
      <motion.div
        className="relative z-10"
        initial="hidden"
        animate={entryReady ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: prefersReducedMotion ? 0 : 0.05,
            },
          },
        }}
      >
        <motion.div
          variants={labelVariants}
          transition={{ duration: 0.75, ease: easeOut, ...instant }}
          className="mb-6 flex flex-wrap items-center gap-2.5"
        >
          <span className="rounded-full border border-white/12 bg-[#06131a]/45 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8de0ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_30px_rgba(86,199,255,0.10)] backdrop-blur-xl">
            DIGITAL SYSTEMS
          </span>
          <span className="rounded-full border border-white/12 bg-[#1a0b04]/45 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff8a3d] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_30px_rgba(255,101,0,0.13)] backdrop-blur-xl">
            AUDIOVISUAL
          </span>
        </motion.div>

        <HeroTitle
          prefersReducedMotion={prefersReducedMotion}
          lineDelay={lineDelay}
          instant={instant}
          isDesktop={isDesktop}
          entryReady={entryReady}
        />

        <motion.p
          variants={fadeUpVariants}
          transition={{
            duration: 0.85,
            ease: easeOut,
            delay: prefersReducedMotion ? 0 : 0.56,
            ...instant,
          }}
          className="mt-7 max-w-xl text-lg leading-[1.8] text-white/60"
        >
          Numixor combines B2B applications, industrial catalogues, corporate
          websites and audiovisual production to help companies modernize sales,
          communication and brand presence.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          transition={{
            duration: 0.85,
            ease: easeOut,
            delay: prefersReducedMotion ? 0 : 0.72,
            ...instant,
          }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <motion.a
            href="#services"
            variants={exploreButtonVariants}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#56C7FF] px-5 py-3 text-sm font-bold text-[#030506] transition-colors hover:bg-white"
          >
            Explore Services
            <motion.span aria-hidden="true" variants={exploreArrowVariants}>
              →
            </motion.span>
          </motion.a>

          <motion.a
            href="/products"
            variants={productsButtonVariants}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:text-[#FF4B16]"
          >
            View Products
            <span aria-hidden="true">→</span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        data-hero-visual
        className="relative flex min-h-[340px] items-center justify-center lg:min-h-[540px] lg:justify-end"
        style={
          enableParallax
            ? { x: springX, y: springY }
            : undefined
        }
        initial="hidden"
        animate={entryReady ? "visible" : "hidden"}
        variants={visualVariants}
        transition={{ duration: 1, ease: easeOut, delay: prefersReducedMotion ? 0 : 0.4, ...instant }}
      >
        <motion.div
          className="relative w-full max-w-[560px] lg:max-w-[620px]"
          animate={
            entryReady && enableFloat
              ? { y: [0, -10, 0], scale: [1, 1.012, 1] }
              : undefined
          }
          transition={
            enableFloat
              ? {
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : undefined
          }
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 30 }}
            animate={entryReady ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 30 }}
            transition={{
              duration: 1,
              ease: easeOut,
              delay: prefersReducedMotion ? 0 : 0.5,
              ...instant,
            }}
            className="relative"
          >
            {/* Cyan ambient glow - top left */}
            <motion.div
              className="pointer-events-none absolute -left-6 -top-6 h-72 w-72 rounded-full bg-[#56C7FF]/10 blur-[80px]"
              animate={
                enableFloat
                && entryReady
                  ? { opacity: [0.7, 1, 0.7] }
                  : undefined
              }
              transition={
                enableFloat
                  ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
            />
            {/* Orange ambient glow - bottom right */}
            <motion.div
              className="pointer-events-none absolute -bottom-4 -right-4 h-64 w-64 rounded-full bg-[#FF4B16]/10 blur-[70px]"
              animate={
                enableFloat
                && entryReady
                  ? { opacity: [0.6, 0.9, 0.6] }
                  : undefined
              }
              transition={
                enableFloat
                  ? { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }
                  : undefined
              }
            />
            {/* Subtle center ambient blend */}
            <div className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-br from-[#56C7FF]/8 to-[#FF4B16]/6 blur-[60px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.imgur.com/3b5BVDN.png"
              alt="Numixor digital and audiovisual work preview"
              className="relative z-10 w-full object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
              style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.35))" }}
            />
            {/* Grounding plane / dark reflection surface */}
            <div
              className="pointer-events-none absolute -bottom-6 left-[10%] right-[10%] h-16 lg:h-20"
              style={{
                background: "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.25) 50%, transparent 80%)",
                borderRadius: "50%",
                filter: "blur(8px)",
              }}
            />
            {/* Subtle reflection of devices */}
            <div
              className="pointer-events-none absolute -bottom-10 left-[8%] right-[8%] h-12 overflow-hidden opacity-[0.06] lg:h-16"
              style={{
                background: "linear-gradient(to bottom, rgba(86,199,255,0.3), transparent)",
                borderRadius: "50%",
                filter: "blur(6px)",
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
