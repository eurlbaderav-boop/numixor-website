"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Wordmark } from "@/components/wordmark";

const contactCards = [
  {
    title: "Email Us",
    text: "hello@numixor.com",
    icon: "mail",
    accent: "cyan",
  },
  {
    title: "Call Us",
    text: "+213 555 123 456",
    icon: "phone",
    accent: "cyan",
  },
  {
    title: "Visit Us",
    text: "Algiers, Algeria",
    icon: "pin",
    accent: "orange",
  },
  {
    title: "Working Hours",
    text: "Sun-Thu, 9:00 AM - 6:00 PM",
    icon: "clock",
    accent: "orange",
  },
];

const nextSteps = [
  {
    number: "01",
    title: "Strategy Call",
    description:
      "We discuss your goals, challenges, and vision to understand how we can help.",
    icon: "users",
    accent: "cyan",
  },
  {
    number: "02",
    title: "Proposal & Scope",
    description:
      "You'll receive a tailored proposal with scope, timeline, and pricing.",
    icon: "file",
    accent: "cyan",
  },
  {
    number: "03",
    title: "Project Kickoff",
    description:
      "Once approved, we kick off your project and bring your vision to life.",
    icon: "rocket",
    accent: "orange",
  },
];

const faqs = [
  {
    question: "How quickly do you reply?",
    answer: "We typically respond within a few hours during business hours.",
    icon: "message",
    accent: "cyan",
  },
  {
    question: "Do you work internationally?",
    answer: "Yes! We work with clients worldwide and manage projects remotely.",
    icon: "globe",
    accent: "cyan",
  },
  {
    question: "Can we request both digital and audiovisual services?",
    answer: "Absolutely. We offer integrated solutions under one roof.",
    icon: "clapper",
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
      {name === "mail" && (
        <>
          <path {...common} d="M4 6h16v12H4V6Z" />
          <path {...common} d="m4 7 8 6 8-6" />
        </>
      )}
      {name === "phone" && (
        <>
          <path {...common} d="M8 4 5 7c.4 6.5 5.5 11.6 12 12l3-3-4-4-2.2 2.2a12 12 0 0 1-4-4L12 8 8 4Z" />
        </>
      )}
      {name === "pin" && (
        <>
          <path {...common} d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" />
          <path {...common} d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        </>
      )}
      {name === "clock" && (
        <>
          <path {...common} d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path {...common} d="M12 7v5l3 2" />
        </>
      )}
      {name === "arrow" && <path {...common} d="M5 12h14m-6-6 6 6-6 6" />}
      {name === "send" && (
        <>
          <path {...common} d="m22 2-7 20-4-9-9-4 20-7Z" />
          <path {...common} d="M22 2 11 13" />
        </>
      )}
      {name === "users" && (
        <>
          <path {...common} d="M16 20a4 4 0 0 0-8 0" />
          <path {...common} d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path {...common} d="M20 19a3.5 3.5 0 0 0-3-3.4" />
          <path {...common} d="M17 5.4a3.5 3.5 0 0 1 0 6.2" />
        </>
      )}
      {name === "file" && (
        <>
          <path {...common} d="M7 3h7l4 4v14H7V3Z" />
          <path {...common} d="M14 3v5h4" />
          <path {...common} d="M10 13h5" />
          <path {...common} d="M10 17h5" />
        </>
      )}
      {name === "rocket" && (
        <>
          <path {...common} d="M13 14 10 11c1.8-4.5 5-7 10-7-.1 5-2.5 8.2-7 10Z" />
          <path {...common} d="M10 11 5 12l-2 5 5-2 1-5" />
          <path {...common} d="M13 14v5l-5 2 2-5" />
          <path {...common} d="M16 8h.01" />
        </>
      )}
      {name === "message" && (
        <>
          <path {...common} d="M5 5h14v10H8l-3 4V5Z" />
          <path {...common} d="M9 9h6" />
          <path {...common} d="M9 12h4" />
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
      {name === "clapper" && (
        <>
          <path {...common} d="M4 8h16v11H4V8Z" />
          <path {...common} d="M4 8 7 3h4L8 8" />
          <path {...common} d="m12 8 3-5h4l-3 5" />
          <path {...common} d="m10 12 5 3-5 3v-6Z" />
        </>
      )}
      {name === "nav" && (
        <>
          <path {...common} d="m12 2 7 19-7-4-7 4 7-19Z" />
        </>
      )}
      {name === "plus" && (
        <>
          <path {...common} d="M12 5v14" />
          <path {...common} d="M5 12h14" />
        </>
      )}
    </svg>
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

export default function ContactPage() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(86,199,255,0.16),transparent_31%),radial-gradient(circle_at_84%_8%,rgba(255,75,22,0.14),transparent_30%),linear-gradient(180deg,#05070A_0%,#030506_52%,#05070A_100%)]" />
      <Navbar activePath="/contact" />

      <section className="relative mx-auto grid w-full max-w-[1320px] gap-12 px-5 pt-[130px] pb-[82px] md:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="relative z-10">
          <SectionLabel>CONTACT US</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-[76px] lg:leading-[0.95]">
            Let&apos;s build something
            <br />
            <span className="bg-gradient-to-r from-[#56C7FF] via-[#E1A2C5] to-[#FF4B16] bg-clip-text text-transparent">
              exceptional together.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/68">
            Have a project in mind or need expert guidance? Get in touch with
            our team. We&apos;re here to help you create powerful digital products,
            compelling audiovisual experiences, and strategic solutions that
            deliver results.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#56C7FF] px-5 py-3 text-sm font-bold text-[#030506] shadow-[0_18px_40px_rgba(86,199,255,0.18)] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Start a Project
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="mailto:hello@numixor.com"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
            >
              Book a Call
            </a>
          </div>

          <div className="mt-10 grid gap-4">
            {contactCards.map((card) => (
              <article
                key={card.title}
                className="group flex items-center gap-4 rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-4 shadow-[0_14px_38px_rgba(0,0,0,0.15)] transition duration-[250ms] hover:-translate-y-1 hover:border-[#56C7FF]/30 hover:bg-white/[0.06] hover:shadow-[0_18px_48px_rgba(86,199,255,0.10)]"
              >
                <AccentIcon name={card.icon} accent={card.accent} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/58">{card.text}</p>
                </div>
                <span className="text-white/34 transition group-hover:text-[#FF4B16]">
                  <Icon name="arrow" />
                </span>
              </article>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4B16]/12 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-[-0.045em] text-white">
              Send us a message
            </h2>
            <p className="mt-3 text-base leading-7 text-white/58">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full Name">
                <input className={inputClass} placeholder="Your full name" />
              </Field>
              <Field label="Company">
                <input className={inputClass} placeholder="Your company name" />
              </Field>
              <Field label="Email Address">
                <input
                  className={inputClass}
                  placeholder="you@company.com"
                  type="email"
                />
              </Field>
              <Field label="Phone Number">
                <input className={inputClass} placeholder="+213 555 123 456" />
              </Field>
              <Field label="Service Interested In">
                <select className={inputClass} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Digital Products</option>
                  <option>Audiovisual Production</option>
                  <option>Senior Solutions</option>
                  <option>Brand & Strategy</option>
                  <option>Full Ecosystem</option>
                </select>
              </Field>
              <Field label="Budget Range">
                <select className={inputClass} defaultValue="">
                  <option value="" disabled>
                    Select your budget
                  </option>
                  <option>Less than 100,000 DA</option>
                  <option>100,000 DA - 300,000 DA</option>
                  <option>300,000 DA - 700,000 DA</option>
                  <option>700,000 DA+</option>
                  <option>Not sure yet</option>
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Project Details">
                <textarea
                  className={`${inputClass} min-h-[150px] resize-none`}
                  maxLength={1000}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  value={message}
                />
              </Field>
              <p className="mt-2 text-right text-xs text-white/42">
                {message.length} / 1000
              </p>
            </div>

            {submitted && (
              <p className="mt-4 rounded-2xl border border-[#56C7FF]/25 bg-[#56C7FF]/10 px-4 py-3 text-sm font-semibold text-[#56C7FF]">
                Message prepared. We&apos;ll follow up shortly.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#56C7FF] to-[#FF6500] px-6 py-3.5 text-sm font-bold text-[#030506] shadow-[0_18px_42px_rgba(86,199,255,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(255,101,0,0.16)]"
            >
              Send Message
              <Icon name="send" />
            </button>
          </div>
        </form>
      </section>

      <section className="relative mx-auto grid w-full max-w-[1320px] gap-6 px-5 py-[82px] md:px-6 lg:grid-cols-2">
        <article className="rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_22px_62px_rgba(0,0,0,0.16)] sm:p-8">
          <h2 className="text-3xl font-bold tracking-[-0.045em] text-white">
            Visit Our Office
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/62">
            We&apos;d love to meet you in person. Our office is located in the
            heart of Algiers.
          </p>
          <div className="relative mt-7 min-h-[320px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#071015]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_38%,rgba(86,199,255,0.16),transparent_24%),radial-gradient(circle_at_68%_58%,rgba(255,101,0,0.14),transparent_22%)]" />
            {["Algiers Centre", "El Biar", "Hydra", "Sidi M'Hamed", "Bab El Oued"].map(
              (label, index) => (
                <span
                  key={label}
                  className={`absolute rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/52 ${
                    [
                      "left-7 top-8",
                      "right-9 top-12",
                      "bottom-12 left-10",
                      "bottom-8 right-10",
                      "left-1/2 top-1/2 -translate-x-1/2",
                    ][index]
                  }`}
                >
                  {label}
                </span>
              ),
            )}
            <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF4B16] text-white shadow-[0_0_42px_rgba(255,75,22,0.38)]">
                <Icon name="pin" />
              </span>
              <div className="mt-3 rounded-2xl border border-white/10 bg-[#030506]/86 px-4 py-3 text-center shadow-[0_20px_52px_rgba(0,0,0,0.32)] backdrop-blur">
                <p className="text-sm font-bold text-white">Numixor Office</p>
                <p className="mt-1 text-xs text-white/56">Algiers, Algeria</p>
              </div>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Algiers%2C%20Algeria"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
          >
            Get Directions
            <Icon name="nav" />
          </a>
        </article>

        <article className="rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_22px_62px_rgba(0,0,0,0.16)] sm:p-8">
          <h2 className="text-3xl font-bold tracking-[-0.045em] text-white">
            What happens next
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/62">
            A clear process from our first conversation to project launch.
          </p>
          <div className="relative mt-8 space-y-5">
            <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-[#56C7FF]/30 via-white/10 to-[#FF4B16]/30" />
            {nextSteps.map((step) => (
              <div
                key={step.number}
                className="relative flex gap-4 rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-4"
              >
                <AccentIcon name={step.icon} accent={step.accent} />
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#56C7FF]">
                    {step.number}
                  </span>
                  <h3 className="mt-1 font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/58">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 py-[82px] md:px-6">
        <div className="grid gap-7 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
          <div>
            <SectionLabel>QUICK ANSWERS</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
              Quick answers
            </h2>
            <p className="mt-4 max-w-sm text-base leading-7 text-white/62">
              Common questions from clients. Need more info? Just reach out.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="group rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 shadow-[0_16px_46px_rgba(0,0,0,0.16)] transition duration-[250ms] hover:-translate-y-1.5 hover:border-[#56C7FF]/35 hover:bg-white/[0.06]"
              >
                <div className="flex items-start justify-between gap-4">
                  <AccentIcon name={faq.icon} accent={faq.accent} />
                  <span className="text-white/34 transition group-hover:text-[#FF4B16]">
                    <Icon name="plus" />
                  </span>
                </div>
                <h3 className="mt-6 font-bold text-white">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/58">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 pt-[66px] pb-[82px] md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#56C7FF]/18 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#FF4B16]/20 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.06)_0,transparent_32%,rgba(255,101,0,0.08)_100%)]" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Ready to move
                <br />
                <span className="bg-gradient-to-r from-[#56C7FF] to-[#FF4B16] bg-clip-text text-transparent">
                  your brand forward?
                </span>
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/64">
                Let&apos;s create something extraordinary together.
              </p>
            </div>
            <Link
              href="/start-project"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#030506] transition hover:bg-[#56C7FF]"
            >
              Start Your Project
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative border-t border-white/10 bg-[#030506]">
        <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 py-9 md:px-6 lg:grid-cols-[1fr_0.65fr_0.65fr_0.7fr_0.8fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/58">
              Digital solutions that drive growth, performance, and lasting
              impact.
            </p>
            <p className="mt-8 text-xs text-white/38">
              © 2024 Numixor. All rights reserved.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Solutions
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <Link href="/products" className="block hover:text-[#56C7FF]">
                Digital Products
              </Link>
              <Link
                href="/audiovisual-production"
                className="block hover:text-[#56C7FF]"
              >
                Audiovisual
              </Link>
              <Link
                href="/senior-solutions"
                className="block hover:text-[#56C7FF]"
              >
                Senior Solutions
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Company
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <Link href="/" className="block hover:text-[#56C7FF]">
                About Us
              </Link>
              <Link href="/products" className="block hover:text-[#56C7FF]">
                Our Process
              </Link>
              <Link href="/products" className="block hover:text-[#56C7FF]">
                Case Studies
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <a href="mailto:hello@numixor.com" className="block hover:text-[#56C7FF]">
                hello@numixor.com
              </a>
              <a href="tel:+213555123456" className="block hover:text-[#56C7FF]">
                +213 555 123 456
              </a>
              <p>Algiers, Algeria</p>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Follow Us
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {["in", "x", "be", "ig"].map((item) => (
                <span
                  key={item}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white/70 transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-4 text-xs text-white/38">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
