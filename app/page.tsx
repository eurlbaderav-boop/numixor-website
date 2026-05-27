"use client";

import { useRef, useEffect, useState, useCallback, type ReactNode } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { HomeHero } from "@/components/home-hero";
import { ImpactContinuum } from "@/components/impact-continuum";
import { Navbar } from "@/components/navbar";
import { ShowcaseCarousel } from "@/components/showcase-carousel";
import { Wordmark } from "@/components/wordmark";

/* ─── Shared scroll-reveal animation config ─── */
const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const revealStrongVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0 },
};

const partnerStaggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const partnerStaggerItem = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const capabilityStrip = [
  {
    title: "Digital Products",
    description: "Scalable business apps and digital systems.",
    tooltip:
      "We build scalable B2B apps, platforms and dashboards that help companies organize operations and sell faster.",
    icon: "monitor",
    accent: "cyan",
  },
  {
    title: "Industrial Catalogue",
    description: "Products, specs, filters and technical sheets.",
    tooltip:
      "We structure product families, technical sheets, filters and quote flows for industrial and B2B companies.",
    icon: "layers",
    accent: "orange",
  },
  {
    title: "Audiovisual Production",
    description: "Corporate films and content that communicate.",
    tooltip:
      "We produce corporate films, product videos, interviews and social content that make brands look stronger.",
    icon: "play",
    accent: "orange",
  },
  {
    title: "Brand & Strategy",
    description: "Positioning, identity and campaign assets.",
    tooltip:
      "We help companies clarify their positioning, visual identity and communication direction.",
    icon: "pen",
    accent: "cyan",
  },
  {
    title: "Performance",
    description: "Data-driven results and measurable growth.",
    tooltip:
      "We design systems and content around clear business goals, measurable results and long-term growth.",
    icon: "chart",
    accent: "cyan",
  },
];

const partners = [
  {
    name: "NESDA",
    image: "https://i.imgur.com/KUYQWUj.png",
    tag: "Startup Support",
  },
  {
    name: "CPA BANK",
    image: "https://i.imgur.com/nCG38z6.png",
    tag: "Finance",
  },
  {
    name: "SWISS J & I",
    image: "https://i.imgur.com/2saBc9y.png",
    tag: "Trading",
  },
  {
    name: "CAMPUS S@I PARIS",
    image: "https://i.imgur.com/UbmuAp5.png",
    tag: "Education",
  },
  {
    name: "IPEX LONDON",
    image: "https://i.imgur.com/gcv0haP.png",
    tag: "Events",
  },
  {
    name: "OIL BRIDGE",
    image: "https://i.imgur.com/87SRk6h.png",
    tag: "Trading",
  },
  {
    name: "Partner Name 07",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Partner Name 08",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=85",
  },
];

function LineIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
      {name === "briefcase" && (
        <>
          <path {...common} d="M9 7V6a3 3 0 0 1 6 0v1" />
          <path {...common} d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
          <path {...common} d="M4 13h16" />
        </>
      )}
      {name === "monitor" && (
        <>
          <path {...common} d="M4 5h16v11H4V5Z" />
          <path {...common} d="M9 20h6" />
          <path {...common} d="M12 16v4" />
        </>
      )}
      {name === "play" && (
        <>
          <path {...common} d="M5 6.5h14v11H5v-11Z" />
          <path {...common} d="m10 9 5 3-5 3V9Z" />
        </>
      )}
      {name === "pen" && (
        <>
          <path {...common} d="m4 20 4.2-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" />
          <path {...common} d="m14 7 3 3" />
        </>
      )}
      {name === "layers" && (
        <>
          <path {...common} d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
          <path {...common} d="m4 12 8 4.5 8-4.5" />
          <path {...common} d="m4 16.5 8 4.5 8-4.5" />
        </>
      )}
      {name === "chart" && (
        <>
          <path {...common} d="M4 19V5" />
          <path {...common} d="M4 19h16" />
          <path {...common} d="M8 15v-4" />
          <path {...common} d="M12 15V8" />
          <path {...common} d="M16 15v-6" />
        </>
      )}
      {name === "globe" && (
        <>
          <path {...common} d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path {...common} d="M3.6 9h16.8" />
          <path {...common} d="M3.6 15h16.8" />
          <path {...common} d="M12 3a14 14 0 0 1 0 18" />
          <path {...common} d="M12 3a14 14 0 0 0 0 18" />
        </>
      )}
    </svg>
  );
}

function DashboardMockup({ activated = false }: { activated?: boolean }) {
  return (
    <div className="relative h-[230px] overflow-hidden rounded-[1.4rem] bg-[#071015] shadow-[0_22px_60px_rgba(0,0,0,0.24)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://i.imgur.com/o3cN3tn.png"
        alt="Digital products preview"
        className="h-full w-full object-cover object-center transition duration-[350ms] group-hover:scale-[1.035]"
      />
      {activated && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(86,199,255,0.14), transparent 65%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.0, ease: "easeOut", delay: 0.1 }}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030506]/30 via-transparent to-white/[0.03]" />
    </div>
  );
}

function VideoMockup({ activated = false }: { activated?: boolean }) {
  return (
    <div className="relative h-[230px] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#090909] shadow-[0_22px_60px_rgba(0,0,0,0.24)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://i.imgur.com/jSg7bvz.png"
        alt="Audiovisual production preview"
        className="h-full w-full object-cover object-center transition duration-[350ms] group-hover:scale-[1.035]"
      />
      {activated && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,107,48,0.10), transparent 65%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.0, ease: "easeOut", delay: 0.1 }}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030506]/32 via-transparent to-white/[0.03]" />
    </div>
  );
}

function OfferCard({
  href,
  title,
  text,
  cta,
  icon,
  children,
  chips,
  accent = "cyan",
  cardVisible = false,
}: {
  href: string;
  title: string;
  text: string;
  cta: string;
  icon: string;
  children: ReactNode;
  chips?: string[];
  accent?: "cyan" | "orange";
  cardVisible?: boolean;
}) {
  const cardCtrl = useAnimation();
  const borderCtrl = useAnimation();
  const rm = Boolean(useReducedMotion());
  const firedRef = useRef(false);

  // Reveal card + border glow — fires exactly once when cardVisible becomes true
  const revealCard = useCallback(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    cardCtrl.start({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    });
    setTimeout(async () => {
      await borderCtrl.start({ opacity: 1, transition: { duration: 0.1 } });
      borderCtrl.start({ opacity: 0, transition: { duration: 0.65, ease: "easeOut" } });
    }, 60);
  }, [cardCtrl, borderCtrl]);

  // Reveal only when cardVisible transitions to true — no early reveals, no fallbacks
  useEffect(() => {
    if (!cardVisible || rm) return;
    revealCard();
  }, [cardVisible, rm, revealCard]);

  // Reduced motion: reveal immediately on mount
  useEffect(() => {
    if (!rm) return;
    firedRef.current = true;
    cardCtrl.set({ opacity: 1, y: 0, scale: 1 });
  }, [rm, cardCtrl]);

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={cardCtrl}
      className="group relative grid min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_20%_0%,rgba(86,199,255,0.10),transparent_34%),rgba(255,255,255,0.052)] p-6 shadow-[0_20px_56px_rgba(0,0,0,0.18)] backdrop-blur transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:border-[#56C7FF]/30 hover:bg-[radial-gradient(circle_at_20%_0%,rgba(86,199,255,0.14),transparent_34%),rgba(255,255,255,0.065)] hover:shadow-[0_24px_64px_rgba(86,199,255,0.10),0_0_0_1px_rgba(86,199,255,0.08)] sm:p-7 lg:min-h-[460px] lg:grid-rows-[1fr_auto]"
    >
      {/* Circuit-fork activation border glow */}
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-[2rem] border-2 border-[#56C7FF]/65"
        initial={{ opacity: 0 }}
        animate={borderCtrl}
      />
      {/* Top-edge glow line */}
      <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#56C7FF]/35 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">{children}</div>
      <div className="relative">
        <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 ${accent === "orange" ? "bg-[#FF4B16]/10 text-[#FF4B16]" : "bg-[#56C7FF]/10 text-[#56C7FF]"}`}>
          <LineIcon name={icon} />
        </span>
        <h3 className="text-3xl font-bold tracking-[-0.045em] text-white">{title}</h3>
        <p className="mt-3 text-sm leading-[1.85] text-white/68">{text}</p>
        {chips && chips.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-sm ${
                  accent === "orange"
                    ? "border-[#FF4B16]/20 bg-[#FF4B16]/10 text-[#FF4B16]/80"
                    : "border-[#56C7FF]/20 bg-[#56C7FF]/10 text-[#56C7FF]/80"
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
        )}
        <span
          className={`mt-5 inline-flex items-center rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 group-hover:translate-x-0.5 ${
            accent === "orange"
              ? "border-[#FF4B16]/25 bg-[#FF4B16]/10 text-[#FF4B16] group-hover:bg-[#FF4B16]/14"
              : "border-[#56C7FF]/25 bg-[#56C7FF]/10 text-[#56C7FF] group-hover:bg-[#56C7FF]/14"
          }`}
        >
          {cta}
        </span>
      </div>
    </motion.a>
  );
}


function CapabilityStrip() {
  const rm = Boolean(useReducedMotion());
  return (
    <motion.section
      className="mx-auto w-full max-w-[1320px] px-5 md:px-6 relative z-20 pt-10 pb-10 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16"
      initial={rm ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={revealVariants}
      transition={{ duration: 0.9, ease: REVEAL_EASE }}
    >
      <div className="relative z-10 grid gap-px overflow-visible rounded-[1.6rem] border border-white/10 bg-white/[0.07] p-px shadow-[0_18px_50px_rgba(0,0,0,0.16)] backdrop-blur md:grid-cols-2 lg:grid-cols-5">
        {capabilityStrip.map((item) => {
          const isOrange = item.accent === "orange";
          const accentText = isOrange ? "text-[#FF4B16]" : "text-[#56C7FF]";
          const accentBg = isOrange ? "bg-[#FF4B16]/10" : "bg-[#56C7FF]/10";
          const accentBorder = isOrange
            ? "group-hover:border-[#FF4B16]/35"
            : "group-hover:border-[#56C7FF]/35";
          const accentShadow = isOrange
            ? "group-hover:shadow-[0_18px_42px_rgba(255,75,22,0.12)]"
            : "group-hover:shadow-[0_18px_42px_rgba(86,199,255,0.12)]";

          return (
            <article
              key={item.title}
              className={`group relative overflow-visible border border-transparent bg-[#061014]/92 px-4 py-5 text-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] first:rounded-t-[1.55rem] last:rounded-b-[1.55rem] hover:z-30 hover:-translate-y-[3px] hover:bg-white/[0.07] md:first:rounded-l-[1.55rem] md:first:rounded-tr-none md:last:rounded-b-none md:last:rounded-r-[1.55rem] ${accentBorder} ${accentShadow}`}
            >
              <span
                className={`mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 ${accentBg} ${accentText} transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:shadow-[0_0_20px_currentColor]`}
              >
                <LineIcon name={item.icon} />
              </span>
              <h3 className="mt-4 text-sm font-bold tracking-[-0.01em] text-white/88 transition group-hover:text-white">
                {item.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-xs leading-5 text-white/56">
                {item.description}
              </p>

              <div className="pointer-events-none absolute bottom-[calc(100%+0.875rem)] left-3 right-3 z-40 hidden translate-y-1 rounded-2xl border border-white/10 bg-[#071015]/92 p-4 text-left opacity-0 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-[250ms] group-hover:translate-y-0 group-hover:opacity-100 md:block">
                <span
                  className={`absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-[#071015]/92`}
                />
                <p className={`text-xs font-bold uppercase tracking-[0.16em] ${accentText}`}>
                  {item.title}
                </p>
                <p className="mt-2 text-xs leading-5 text-white/68">{item.tooltip}</p>
              </div>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}

function LogoScrollerSection({
  eyebrow,
  title,
  description,
  items,
  reducedMotion = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: { name: string; image: string; tag?: string }[];
  reducedMotion?: boolean;
}) {
  const isPartners = eyebrow === "PARTNERS";
  const sectionClass = isPartners ? "partners-section" : "clients-section";
  const headerClass = isPartners ? "partners-header" : "clients-header";
  const trackClass = isPartners ? "partners-track" : "clients-track";
  const cardClass = isPartners ? "partner-card" : "client-card";
  const visibleItems = items.slice(0, 6);

  return (
    <section
      id={isPartners ? "partners" : undefined}
      className={`${sectionClass} mx-auto w-full max-w-[1320px] scroll-mt-28 px-5 md:px-6`}
    >
      <motion.div
        className={`${headerClass} partners-clients-header`}
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={revealVariants}
        transition={{ duration: 0.9, ease: REVEAL_EASE }}
      >
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>
          {title}
        </h2>
        <p className="section-subtitle">
          {description}
        </p>
        {isPartners && (
          <p className="mt-3 text-[13px] leading-5 text-white/38">
            Selected collaborations across education, finance, trading, events and digital transformation.
          </p>
        )}
      </motion.div>

      <motion.div
        className={`${trackClass} scrollbar-hide`}
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={partnerStaggerContainer}
      >
        {visibleItems.map((item) => (
          <motion.article
            key={item.name}
            className={`${cardClass} group`}
            variants={partnerStaggerItem}
            transition={{ duration: 0.8, ease: REVEAL_EASE }}
          >
            <div className="logo-card-image aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#071015]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.name} visual placeholder`}
                loading="lazy"
                className="h-full w-full object-cover opacity-100 transition duration-[350ms] group-hover:scale-[1.04]"
              />
            </div>
            <h3>
              {item.name}
            </h3>
            {item.tag && (
              <p className="mt-1 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-white/32">
                {item.tag}
              </p>
            )}
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

/* ─── Capsule Selector ─── */
function CapsuleSelector({ hoveredCard, reducedMotion }: { hoveredCard: 'left' | 'right' | null; reducedMotion: boolean }) {
  const [orbSide, setOrbSide] = useState<'left' | 'right'>('left');

  useEffect(() => {
    if (hoveredCard !== null) {
      setOrbSide(hoveredCard);
      return;
    }
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setOrbSide((prev) => (prev === 'left' ? 'right' : 'left'));
    }, 3500);
    return () => clearInterval(interval);
  }, [hoveredCard, reducedMotion]);

  const isLeft = orbSide === 'left';
  const iconProps = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, strokeWidth: 1.8 };

  return (
    <div
      className="relative mx-auto h-[46px] w-full max-w-[560px] rounded-[999px] border border-white/[0.08] p-[3px] shadow-[inset_0_1px_6px_rgba(0,0,0,0.45),0_0_20px_rgba(0,0,0,0.12)] backdrop-blur-xl"
      style={{ background: 'linear-gradient(135deg, rgba(5,10,14,0.75), rgba(12,20,28,0.70))' }}
    >
      <div className="relative flex h-full w-full items-center">
        {/* Sliding capsule indicator */}
        <motion.div
          className="pointer-events-none absolute inset-y-0 z-0 w-1/2"
          animate={{ x: isLeft ? 0 : '100%' }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="h-full w-full rounded-[999px]"
            style={{
              background: isLeft
                ? 'linear-gradient(135deg, rgba(14,165,233,0.18), rgba(8,47,73,0.18))'
                : 'linear-gradient(135deg, rgba(249,115,22,0.16), rgba(69,26,3,0.16))',
              border: isLeft
                ? '1px solid rgba(56,189,248,0.32)'
                : '1px solid rgba(249,115,22,0.32)',
              boxShadow: isLeft
                ? '0 0 14px 2px rgba(56,189,248,0.10), inset 0 1px 1px rgba(255,255,255,0.05)'
                : '0 0 14px 2px rgba(249,115,22,0.08), inset 0 1px 1px rgba(255,255,255,0.05)',
              transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
            }}
          />
        </motion.div>

        {/* Left tab — Digital Products */}
        <span
          className={`relative z-10 flex flex-1 select-none items-center justify-center gap-2 text-[13px] font-semibold transition-colors duration-300 sm:text-[14px] ${
            isLeft ? 'text-[#38bdf8]' : 'text-white/38 hover:text-white/52'
          }`}
        >
          <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
            <path {...iconProps} d="M4 5h16v11H4V5Z" />
            <path {...iconProps} d="M9 20h6" />
            <path {...iconProps} d="M12 16v4" />
          </svg>
          Digital Products
        </span>

        {/* Right tab — Audiovisual Production */}
        <span
          className={`relative z-10 flex flex-1 select-none items-center justify-center gap-2 text-[13px] font-semibold transition-colors duration-300 sm:text-[14px] ${
            !isLeft ? 'text-[#f97316]' : 'text-white/38 hover:text-white/52'
          }`}
        >
          <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
            <path {...iconProps} d="M5 6.5h14v11H5v-11Z" />
            <path {...iconProps} d="m10 9 5 3-5 3V9Z" />
          </svg>
          Audiovisual Production
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const [circuitFired, setCircuitFired] = useState(false);
  const [leftPathComplete, setLeftPathComplete] = useState(false);
  const [rightPathComplete, setRightPathComplete] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<'left' | 'right' | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const handleCircuitReady = useCallback(() => setCircuitFired(true), []);

  useEffect(() => {
    const browserWindow = window as Window & { __numixorIntroComplete?: boolean };

    const completeIntro = () => {
      const timer = setTimeout(() => setIntroComplete(true), 0);
      return timer;
    };

    let timer: ReturnType<typeof setTimeout> | undefined;
    const onIntroComplete = () => {
      timer = completeIntro();
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        timer = completeIntro();
      }
    };

    window.addEventListener("numixor:intro-complete", onIntroComplete);
    window.addEventListener("pageshow", onPageShow);

    const storedIntroState = sessionStorage.getItem("numixor-initial-loader-seen");
    const navigationEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isHistoryRestore = navigationEntry?.type === "back_forward";
    const shouldSkipIntro =
      reducedMotion ||
      browserWindow.__numixorIntroComplete ||
      isHistoryRestore ||
      (storedIntroState !== null && storedIntroState !== "playing");

    if (shouldSkipIntro) {
      timer = completeIntro();
    }

    const fallbackTimer = setTimeout(() => setIntroComplete(true), 3500);

    return () => {
      window.removeEventListener("numixor:intro-complete", onIntroComplete);
      window.removeEventListener("pageshow", onPageShow);
      if (timer) clearTimeout(timer);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [reducedMotion]);

  // Set path-complete states once the SVG paths have fully drawn
  // Left path:  duration 0.58s → done at 580ms + 100ms grace = 680ms
  // Right path: delay 0.1s + duration 0.5s → done at 600ms + 100ms grace = 700ms
  useEffect(() => {
    if (!circuitFired) return;
    if (reducedMotion) {
      const timer = setTimeout(() => {
        setLeftPathComplete(true);
        setRightPathComplete(true);
      }, 0);
      return () => clearTimeout(timer);
    }
    const t1 = setTimeout(() => setLeftPathComplete(true), 680);
    const t2 = setTimeout(() => setRightPathComplete(true), 700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [circuitFired, reducedMotion]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(86,199,255,0.16),transparent_30%),radial-gradient(circle_at_80%_5%,rgba(255,75,22,0.12),transparent_28%),linear-gradient(180deg,#05070A_0%,#030506_48%,#05070A_100%)]" />

      <Navbar activePath="/" />

      <HomeHero introComplete={introComplete} />

      <ImpactContinuum onCircuitReady={handleCircuitReady} />

      <ShowcaseCarousel />

      <section
        data-business-systems
        className="relative mx-auto w-full max-w-[1320px] px-5 pt-4 pb-16 md:px-6 md:pt-6 md:pb-20 lg:pt-8 lg:pb-24"
      >
        <motion.div
          className="mb-7 lg:mb-9"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: REVEAL_EASE }}
        >
          <CapsuleSelector hoveredCard={hoveredCard} reducedMotion={reducedMotion} />
        </motion.div>
        <div data-offer-grid className="relative grid gap-6 lg:grid-cols-2">
          <div data-offer-card onMouseEnter={() => setHoveredCard('left')} onMouseLeave={() => setHoveredCard(null)}>
            <OfferCard
              href="/products"
              title="Digital Products"
              icon="monitor"
              cta="Explore digital solutions →"
              text="We build B2B applications, corporate websites, industrial product catalogues, quote request flows, POS tools and executive dashboards that help companies organize operations and accelerate sales."
              chips={["Websites", "B2B Apps", "Dashboards", "Catalogues"]}
              accent="cyan"
              cardVisible={leftPathComplete}
            >
              <DashboardMockup activated={leftPathComplete} />
            </OfferCard>
          </div>

          <div data-offer-card onMouseEnter={() => setHoveredCard('right')} onMouseLeave={() => setHoveredCard(null)}>
            <OfferCard
              href="/audiovisual-production"
              title="Audiovisual Production"
              icon="play"
              cta="Explore production →"
              text="We create premium visual content, corporate films, product videos, interviews, photography and social campaigns that strengthen brand presence and help companies communicate with impact."
              chips={["Corporate Films", "Product Videos", "Interviews", "Brand Content"]}
              accent="orange"
              cardVisible={rightPathComplete}
            >
              <VideoMockup activated={rightPathComplete} />
            </OfferCard>
          </div>
        </div>
      </section>

      <CapabilityStrip />

      <div id="services" className="pt-10 md:pt-12 lg:pt-14">
        <LogoScrollerSection
          eyebrow="PARTNERS"
          title="Our Partners and Clients"
          description="Trusted companies and collaborators we build with."
          items={partners.slice(0, 6)}
          reducedMotion={reducedMotion}
        />
      </div>

      <motion.section
        className="mx-auto w-full max-w-[1320px] px-5 pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24 md:px-6"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={revealStrongVariants}
        transition={{ duration: 0.95, ease: REVEAL_EASE }}
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#071015] p-8 shadow-[0_28px_80px_rgba(0,0,0,0.32)] sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#56C7FF]/16 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-16 right-16 h-64 w-64 rounded-full bg-[#FF4B16]/12 blur-[80px]" />
          <span className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#56C7FF]/30 to-transparent" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                Ready to build a digital system that looks premium and works seriously?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Websites, apps, dashboards and audiovisual content designed as one connected growth system.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/start-project"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#030506] shadow-[0_14px_34px_rgba(255,255,255,0.08)] transition-all duration-[280ms] hover:-translate-y-0.5 hover:bg-[#56C7FF] hover:shadow-[0_18px_44px_rgba(86,199,255,0.18)]"
              >
                Start a Project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white/80 backdrop-blur transition-all duration-[280ms] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.10] hover:text-white"
              >
                View Services
              </a>
            </div>
          </div>
          <p className="relative mt-6 text-xs text-white/32 lg:mt-8">Response within 24 hours.</p>
        </div>
      </motion.section>

      <motion.footer
        id="contact"
        className="relative border-t border-white/10 bg-[#030506]"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: REVEAL_EASE }}
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-6 grid gap-8 py-9 lg:grid-cols-[0.95fr_1.45fr_0.75fr] lg:items-center">
          <div>
            <Wordmark compact />
            <p className="mt-3 text-sm text-white/56">
              Digital Products • B2B Apps • Audiovisual Content
            </p>
          </div>

          <div className="grid gap-3 text-sm text-white/62 sm:grid-cols-3 lg:justify-items-center">
            <a href="mailto:hello@numixor.com" className="hover:text-[#56C7FF]">
              hello@numixor.com
            </a>
            <a href="tel:+213555123456" className="hover:text-[#56C7FF]">
              +213 555 123 456
            </a>
            <p>Algiers, Algeria</p>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            {["LinkedIn", "Instagram", "YouTube", "Behance"].map((item) => (
              <span
                key={item}
                className="flex h-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-bold text-white/60 transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.footer>
    </main>
  );
}
