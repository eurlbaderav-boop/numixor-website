"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "https://i.imgur.com/o3cN3tn.png",
    label: "NUMIXOR CORE",
    title: "Digital systems and audiovisual power in one ecosystem.",
    description:
      "Numixor connects premium websites, business tools, apps and cinematic content into one modern growth system.",
    cta: "Explore Numixor",
    href: "#services",
  },
  {
    image: "https://i.imgur.com/ZHeAT0v.png",
    label: "WEBSITE BUILDING",
    title: "Premium websites built to make brands look serious.",
    description:
      "Fast, elegant and conversion-focused websites designed for companies that want a stronger digital presence.",
    cta: "Build a Website",
    href: "/start-project",
  },
  {
    image: "https://i.imgur.com/jSg7bvz.png",
    label: "AUDIOVISUAL PRODUCTION",
    title: "Cinematic visuals that make companies feel premium.",
    description:
      "Corporate films, product videos, interviews and branded content crafted with a high-end production identity.",
    cta: "Watch Audiovisual Work",
    href: "/audiovisual-production",
  },
  {
    image: "https://i.imgur.com/u93DuiZ.png",
    label: "APP MAKING",
    title: "Mobile apps and platforms designed for real business use.",
    description:
      "From MVP prototypes to business apps, Numixor builds clean digital products with modern user experience.",
    cta: "Start an App Project",
    href: "/start-project",
  },
];

export function ShowcaseCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className="mx-auto w-full max-w-[1320px] px-5 py-10 md:px-6 md:py-12 lg:py-14">
      {/* ─── Carousel wrapper with orbit pulse ─── */}
      <div className="relative isolate">
        {/* Animated orbit pulse SVG – comet travels around card border */}
        <svg
          className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible md:block"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx="36"
            ry="36"
            pathLength="1"
            className="showcase-orbit-path"
          />
        </svg>

        <div
          className="group/carousel relative z-10 h-[520px] overflow-hidden rounded-[2.25rem] border border-white/[0.12] bg-[#030506] shadow-[0_30px_100px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.035),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-2xl transition-all duration-300 hover:border-white/[0.20] hover:shadow-[0_34px_110px_rgba(0,0,0,0.46),0_0_68px_rgba(86,199,255,0.06),0_0_78px_rgba(255,101,0,0.055),inset_0_1px_0_rgba(255,255,255,0.12)] md:h-[560px] lg:h-[600px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <article
              key={slide.label}
              className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive
                  ? "z-10 translate-x-0 opacity-100"
                  : index < activeIndex
                    ? "z-0 -translate-x-4 opacity-0"
                    : "z-0 translate-x-4 opacity-0"
              }`}
              aria-hidden={!isActive}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt=""
                className={`h-full w-full object-cover transition-transform duration-[3400ms] ease-out ${
                  isActive ? "scale-[1.045]" : "scale-100"
                }`}
                draggable={false}
              />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(86,199,255,0.12),transparent_30%),radial-gradient(circle_at_20%_82%,rgba(255,101,0,0.14),transparent_34%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,5,6,0.92)_0%,rgba(3,5,6,0.72)_36%,rgba(3,5,6,0.26)_68%,rgba(3,5,6,0.62)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,5,6,0.86)_0%,rgba(3,5,6,0.18)_44%,rgba(3,5,6,0.46)_100%)]" />
              <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.62)]" />

              <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 lg:p-12">
                <div className="max-w-3xl">
                  <span className="inline-flex rounded-full border border-white/[0.16] bg-white/[0.08] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_34px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
                    {slide.label}
                  </span>

                  <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[0.98] tracking-[-0.055em] text-white sm:text-5xl lg:text-[64px]">
                    {slide.title}
                  </h2>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                    {slide.description}
                  </p>

                  <a
                    href={slide.href}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white px-5 py-3 text-sm font-bold text-[#030506] shadow-[0_16px_38px_rgba(255,255,255,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#56C7FF]"
                  >
                    {slide.cta}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          onClick={goToPrevious}
          aria-label="Previous showcase slide"
          className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-black/25 text-xl text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_36px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-300 hover:border-white/25 hover:bg-white/[0.12] hover:text-white sm:left-6"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next showcase slide"
          className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-black/25 text-xl text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_36px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-300 hover:border-white/25 hover:bg-white/[0.12] hover:text-white sm:right-6"
        >
          ›
        </button>

        <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.10] bg-black/24 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
          {slides.map((slide, index) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to ${slide.label} slide`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-8 bg-white shadow-[0_0_14px_rgba(255,255,255,0.42)]"
                  : "w-2 bg-white/34 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
        </div>
      </div>

    </section>
  );
}
