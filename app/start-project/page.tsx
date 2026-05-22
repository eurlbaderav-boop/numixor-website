"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

const projectTypes = [
  "Digital Product",
  "Corporate Website",
  "Mobile Application",
  "Dashboard / Internal Tool",
  "Audiovisual Production",
  "Brand & Strategy",
  "Full Business Ecosystem",
  "Other",
];

const budgetRanges = [
  "Less than 100,000 DA",
  "100,000 DA - 300,000 DA",
  "300,000 DA - 700,000 DA",
  "700,000 DA - 1,500,000 DA",
  "1,500,000 DA+",
  "Not sure yet",
];

const timelines = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "1-3 months",
  "3+ months",
  "Flexible",
];

const benefits = [
  {
    title: "Fast first response",
    text: "We respond quickly so you can move forward.",
    icon: "zap",
    accent: "cyan",
  },
  {
    title: "Tailored proposal",
    text: "You'll receive a solution built around your goals.",
    icon: "target",
    accent: "cyan",
  },
  {
    title: "Confidential discussion",
    text: "Your information is safe with us.",
    icon: "shield",
    accent: "orange",
  },
];

const steps = [
  {
    number: "1",
    title: "We review your brief",
    text: "Our team carefully reviews your project details.",
    icon: "file-search",
    accent: "cyan",
  },
  {
    number: "2",
    title: "We contact you",
    text: "We reach out to discuss your needs and ideas.",
    icon: "message",
    accent: "cyan",
  },
  {
    number: "3",
    title: "We send a tailored proposal",
    text: "You receive a custom proposal aligned with your goals.",
    icon: "file-check",
    accent: "orange",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#56C7FF]">
      {children}
    </p>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
      {name === "zap" && (
        <path {...common} d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" />
      )}
      {name === "target" && (
        <>
          <path {...common} d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path {...common} d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
          <path {...common} d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
        </>
      )}
      {name === "shield" && (
        <>
          <path {...common} d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
          <path {...common} d="m9 12 2 2 4-5" />
        </>
      )}
      {name === "send" && (
        <>
          <path {...common} d="m22 2-7 20-4-9-9-4 20-7Z" />
          <path {...common} d="M22 2 11 13" />
        </>
      )}
      {name === "file-search" && (
        <>
          <path {...common} d="M7 3h7l4 4v14H7V3Z" />
          <path {...common} d="M14 3v5h4" />
          <path {...common} d="M10.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          <path {...common} d="m12.3 13.3 2.2 2.2" />
        </>
      )}
      {name === "message" && (
        <>
          <path {...common} d="M5 5h14v10H8l-3 4V5Z" />
          <path {...common} d="M9 9h6" />
          <path {...common} d="M9 12h4" />
        </>
      )}
      {name === "file-check" && (
        <>
          <path {...common} d="M7 3h7l4 4v14H7V3Z" />
          <path {...common} d="M14 3v5h4" />
          <path {...common} d="m10 15 2 2 4-5" />
        </>
      )}
      {name === "spark" && (
        <>
          <path {...common} d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
          <path {...common} d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </>
      )}
    </svg>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030506]/72 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-5 px-5 py-5 md:px-6">
        <Link href="/" aria-label="Numixor home" className="shrink-0">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-sm font-medium text-white/68 shadow-[0_16px_45px_rgba(0,0,0,0.18)] md:flex">
          {[
            { label: "Home", href: "/" },
            { label: "Digital Products", href: "/products" },
            { label: "Audiovisual", href: "/audiovisual-production" },
            { label: "Senior Solutions", href: "/senior-solutions" },
            { label: "Contact Us", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 transition-all duration-[250ms] ease-out hover:bg-[#ff6500]/[0.08] hover:text-[#ff7a1a] hover:[text-shadow:0_0_12px_rgba(255,101,0,0.45)]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/contact"
            className="hidden rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:border-[#56C7FF]/50 hover:text-white sm:inline-flex"
          >
            Log In
          </a>
          <Link
            href="/start-project"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#030506] shadow-[0_16px_38px_rgba(255,255,255,0.12)] transition hover:bg-[#56C7FF]"
          >
            Start a Project
          </Link>
        </div>
      </nav>
    </header>
  );
}

function AccentIcon({ name, accent }: { name: string; accent: string }) {
  const isOrange = accent === "orange";

  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
        isOrange
          ? "bg-[#FF4B16]/12 text-[#FF4B16]"
          : "bg-[#56C7FF]/12 text-[#56C7FF]"
      }`}
    >
      <Icon name={name} />
    </span>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-white/78">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/34 focus:border-[#56C7FF]/60 focus:bg-white/[0.075] focus:ring-4 focus:ring-[#56C7FF]/10";

export default function StartProjectPage() {
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(86,199,255,0.16),transparent_31%),radial-gradient(circle_at_84%_8%,rgba(255,75,22,0.14),transparent_30%),linear-gradient(180deg,#05070A_0%,#030506_52%,#05070A_100%)]" />
      <Navbar />

      <section
        id="project-form"
        className="relative mx-auto grid w-full max-w-[1320px] gap-12 px-5 pt-[130px] pb-[82px] md:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16"
      >
        <div className="relative z-10">
          <SectionLabel>START YOUR PROJECT</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-[74px] lg:leading-[0.98]">
            Tell us about your
            <br />
            project and let&apos;s
            <br />
            <span className="bg-gradient-to-r from-[#56C7FF] via-[#E1A2C5] to-[#FF4B16] bg-clip-text text-transparent">
              build it right.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/68">
            Fill out the form with your project details. Our team will review
            your brief and get back to you with a tailored proposal.
          </p>

          <article className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_22px_62px_rgba(0,0,0,0.16)] sm:p-8">
            <div className="space-y-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <AccentIcon name={benefit.icon} accent={benefit.accent} />
                  <div>
                    <h3 className="font-bold tracking-[-0.02em] text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-white/58">
                      {benefit.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-[#56C7FF]/20 bg-[#56C7FF]/10 px-5 py-4 text-sm font-semibold text-white/72">
              Most clients hear back within{" "}
              <span className="text-[#56C7FF]">24 hours.</span>
            </div>
          </article>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 rounded-[1.9rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4B16]/12 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-[-0.045em] text-white">
              Project request
            </h2>
            <p className="mt-3 text-base leading-7 text-white/58">
              Share the essentials and we&apos;ll prepare a clear next step.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full Name">
                <input
                  className={inputClass}
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                />
              </Field>
              <Field label="Company / Brand">
                <input
                  className={inputClass}
                  name="company"
                  placeholder="Enter your company or brand"
                />
              </Field>
              <Field label="Email Address">
                <input
                  className={inputClass}
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </Field>
              <Field label="Phone Number">
                <input
                  className={inputClass}
                  name="phone"
                  placeholder="+213 555 123 456"
                  type="tel"
                />
              </Field>
              <Field label="Project Type">
                <select className={inputClass} name="projectType" defaultValue="">
                  <option value="" disabled>
                    Select project type
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </Field>
              <Field label="Budget Range">
                <select className={inputClass} name="budget" defaultValue="">
                  <option value="" disabled>
                    Select budget range
                  </option>
                  {budgetRanges.map((range) => (
                    <option key={range}>{range}</option>
                  ))}
                </select>
              </Field>
              <Field label="Timeline">
                <select className={inputClass} name="timeline" defaultValue="">
                  <option value="" disabled>
                    Select timeline
                  </option>
                  {timelines.map((timeline) => (
                    <option key={timeline}>{timeline}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5 grid gap-5">
              <Field label="Project Goals">
                <textarea
                  className={`${inputClass} min-h-[116px] resize-none`}
                  name="goals"
                  placeholder="What are the main goals of your project?"
                />
              </Field>
              <Field label="Additional Notes">
                <textarea
                  className={`${inputClass} min-h-[116px] resize-none`}
                  name="notes"
                  placeholder="Share any additional details that will help us understand your project better."
                />
              </Field>
            </div>

            {success && (
              <p className="mt-5 rounded-2xl border border-[#56C7FF]/25 bg-[#56C7FF]/10 px-4 py-3 text-sm font-semibold text-[#56C7FF]">
                Your project request has been prepared. We&apos;ll contact you
                shortly.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#56C7FF] via-[#B88CFF] to-[#FF6500] px-6 py-3.5 text-sm font-bold text-[#030506] shadow-[0_18px_42px_rgba(86,199,255,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(255,101,0,0.16)]"
            >
              Send Project Request
              <Icon name="send" />
            </button>
          </div>
        </form>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 py-[82px] md:px-6">
        <div className="text-center">
          <SectionLabel>WHAT HAPPENS NEXT</SectionLabel>
        </div>
        <div className="relative mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed border-[#56C7FF]/20 lg:block" />
          {steps.map((step) => (
            <article
              key={step.number}
              className="relative rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_16px_46px_rgba(0,0,0,0.16)] transition duration-[250ms] hover:-translate-y-1.5 hover:border-[#56C7FF]/35 hover:bg-white/[0.06]"
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                    step.accent === "orange"
                      ? "border-[#FF4B16]/45 bg-[#FF4B16]/12 text-[#FF4B16]"
                      : "border-[#56C7FF]/45 bg-[#56C7FF]/12 text-[#56C7FF]"
                  }`}
                >
                  {step.number}
                </span>
                <AccentIcon name={step.icon} accent={step.accent} />
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-[-0.03em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/58">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 pt-[66px] pb-[82px] md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#56C7FF]/18 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#FF4B16]/20 blur-3xl" />
          <div className="absolute left-8 top-8 text-[#56C7FF]/20">
            <Icon name="spark" />
          </div>
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Ready to start something exceptional?
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/64">
                Let&apos;s bring your vision to life with clarity, creativity,
                and precision.
              </p>
            </div>
            <a
              href="#project-form"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#030506] transition hover:bg-[#56C7FF]"
            >
              Start a Project
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative border-t border-white/10 bg-[#030506]">
        <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 py-9 md:px-6 lg:grid-cols-[1fr_1.4fr_0.75fr] lg:items-center">
          <div>
            <Wordmark />
            <p className="mt-3 text-sm text-white/52">
              Digital solutions that drive impact.
            </p>
            <p className="mt-7 text-xs text-white/38">
              © 2024 Numixor. All rights reserved.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-white/58 sm:grid-cols-3">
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
      </footer>
    </main>
  );
}
