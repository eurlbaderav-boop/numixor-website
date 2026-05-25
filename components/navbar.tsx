"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Digital Products", href: "/products" },
  { label: "Audiovisual", href: "/audiovisual-production" },
  { label: "Senior Solutions", href: "/senior-solutions" },
  { label: "Partners & Clients", href: "/#partners" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar({ activePath = "/" }: { activePath?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );
  const [isHovering, setIsHovering] = useState(false);

  const setLinkRef = useCallback(
    (index: number) => (el: HTMLAnchorElement | null) => {
      linkRefs.current[index] = el;
    },
    [],
  );

  const handleMouseEnter = useCallback((index: number) => {
    const link = linkRefs.current[index];
    const container = containerRef.current;
    if (!link || !container) return;
    const cRect = container.getBoundingClientRect();
    const lRect = link.getBoundingClientRect();
    setPill({
      left: lRect.left - cRect.left,
      width: lRect.width,
    });
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  // Recalculate on resize
  useEffect(() => {
    const onResize = () => {
      setIsHovering(false);
      setPill(null);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030506]/72 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-5 px-5 py-5 md:px-6">
        <Link href="/" aria-label="Numixor home" className="shrink-0">
          <Wordmark />
        </Link>

        <div
          ref={containerRef}
          onMouseLeave={handleMouseLeave}
          className="relative hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-sm font-medium text-white/68 shadow-[0_16px_45px_rgba(0,0,0,0.18)] md:flex"
        >
          {/* Sliding pill indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-0 rounded-full bg-white/[0.09] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              top: 4,
              bottom: 4,
              left: pill ? pill.left : 0,
              width: pill ? pill.width : 0,
              opacity: isHovering && pill ? 1 : 0,
            }}
          />

          {NAV_LINKS.map((link, i) => {
            const isActive = link.href === activePath;
            return (
              <Link
                key={link.label}
                href={link.href}
                ref={setLinkRef(i)}
                onMouseEnter={() => handleMouseEnter(i)}
                className={`relative z-10 rounded-full px-4 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#ff7a1a] hover:[text-shadow:0_0_12px_rgba(255,101,0,0.45)] ${
                  isActive
                    ? "bg-[#ff6500]/[0.08] text-[#ff7a1a] [text-shadow:0_0_12px_rgba(255,101,0,0.35)]"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:border-[#56C7FF]/50 hover:text-white sm:inline-flex"
          >
            Log In
          </a>
          <Link
            href="/start-project"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#030506] shadow-[0_16px_38px_rgba(255,255,255,0.12)] transition-all duration-[280ms] hover:-translate-y-0.5 hover:bg-[#56C7FF] hover:shadow-[0_18px_44px_rgba(86,199,255,0.2)]"
          >
            Start a Project
          </Link>
        </div>
      </nav>
    </header>
  );
}
