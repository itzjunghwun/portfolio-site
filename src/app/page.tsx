"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { ImageCarousel } from "../components/ImageCarousel";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const ledgerOneSlides = [
  {
    image: "/images/ledgerone/landing.png",
    title: "Landing Page",
    description:
      "Clean, modern landing page designed to introduce the product and guide users toward onboarding.",
  },
  {
    image: "/images/ledgerone/login.png",
    title: "Authentication System",
    description:
      "Secure login with user authentication and protected access to personalized dashboards.",
  },
  {
    image: "/images/ledgerone/signup.png",
    title: "Account Creation",
    description:
      "User-friendly signup flow with validation and secure credential handling.",
  },
  {
    image: "/images/ledgerone/dashboard.png",
    title: "Invoice Dashboard",
    description:
      "Interactive dashboard for creating, managing, and tracking invoices in real time.",
  },
  {
    image: "/images/ledgerone/darkmode.png",
    title: "Dark Mode Support",
    description:
      "A dark interface for comfort and accessibility in low-light environments.",
  },
];

const specMatchSlides = [
  {
    image: "/images/specmatch/find.webp",
    fit: "contain" as const,
    title: "Find by Use and Budget",
    description:
      "Every computer is rated for what you need. Select up to four to compare them side by side.",
  },
  {
    image: "/images/specmatch/compare.png",
    title: "Side-by-Side Comparison",
    description:
      "Compare up to four computers with a clear recommendation and a cheaper option when one does the same job.",
  },
  {
    image: "/images/specmatch/ai-compare.png",
    title: "AI Workload Estimates",
    description:
      "Checks whether an AI model fits in memory and estimates how fast it runs on each computer.",
  },
  {
    image: "/images/specmatch/gaming.png",
    title: "Plain-Language Ratings",
    description:
      "Gaming, creative, business and school uses, each explained in words anyone can follow.",
  },
];

const projects = [
  {
    name: "SpecMatch",
    kind: "Web app",
    summary:
      "Helps people choose a computer by what they'll use it for and what they can spend. It rates each computer, explains why in plain words, compares up to four side by side, and estimates how well each one runs AI models.",
    stack: ["JavaScript", "Node.js", "HTML", "CSS"],
    slides: specMatchSlides,
    source: "https://github.com/itzjunghwun/specmatch",
  },
  {
    name: "LedgerOne",
    kind: "Full-stack SaaS",
    summary:
      "A full-stack invoicing platform with secure authentication, per-user data isolation, and a responsive dashboard for managing invoices in real time.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    slides: ledgerOneSlides,
    source: "https://github.com/itzjunghwun/ledgerone",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO with full-width splash backdrop */}
      <div className="relative isolate overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.1 }}
        >
          <Image
            src="/images/backdrop2.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/24" />
          {/* phones: fade top to bottom so the text column stays readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/70 via-45% to-[var(--background)] md:hidden" />
          {/* desktop: left fade, as before */}
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-white/88 via-white/52 to-white/10" />
          {/* blend the bottom edge into the page */}
          <div className="absolute inset-x-0 bottom-0 h-24 hidden md:block bg-gradient-to-b from-transparent to-[var(--background)]" />
        </motion.div>

      <motion.section
        className="mx-auto max-w-6xl px-5 sm:px-8 pt-[calc(var(--nav-height)+env(safe-area-inset-top)+2.5rem)] md:pt-[calc(var(--nav-height)+6rem)] grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16 pb-20 md:pb-32"
        {...fadeUp}
        transition={{ duration: 0.6 }}
      >
        {/* Portrait first on phones, right column on desktop */}
        <div className="order-first md:order-last flex justify-center md:justify-end">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[var(--accent)]/25 to-transparent blur-xl"
            />
            <Image
              src="/images/profile.jpg"
              alt="Portrait of Daniel Seog"
              width={1000}
              height={1000}
              priority
              sizes="(min-width: 768px) 360px, 176px"
              className="relative h-44 w-44 rounded-full object-cover shadow-xl ring-4 ring-white sm:h-52 sm:w-52 md:h-auto md:w-[360px] md:rounded-[2rem] md:aspect-[4/5] md:object-[50%_30%]"
            />
          </div>
        </div>

        <div className="text-center md:text-left">
          <h1 className="text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl tracking-tight mb-6">
            Daniel Seog.
            <br />
            <span className="text-[var(--accent-dark)]">Software Developer.</span>
          </h1>

          <p className="mx-auto md:mx-0 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--muted)]">
            I build modern, scalable web applications with a focus on clean UI,
            intuitive UX, and real-world impact.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#work"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-sm font-medium text-white transition hover:bg-[var(--accent-dark)] active:scale-[0.98]"
            >
              View my work <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full glass px-6 text-sm font-medium transition hover:border-[var(--accent)] active:scale-[0.98]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </motion.section>
      </div>

      {/* WORK */}
      <motion.section
        id="work"
        className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 md:pt-20"
        {...fadeUp}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl md:text-4xl tracking-tight">Featured work</h2>
          <Link
            href="https://github.com/itzjunghwun"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-[var(--accent-dark)] hover:underline underline-offset-4"
          >
            More on GitHub <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project) => (
            <article
              key={project.name}
              className="grid gap-8 rounded-3xl glass p-4 sm:p-6 md:grid-cols-[1.35fr_1fr] md:gap-10 md:p-8"
            >
              <ImageCarousel slides={project.slides} />

              <div className="flex flex-col md:py-2">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                  {project.kind}
                </p>
                <h3 className="mt-2 text-3xl tracking-tight">{project.name}</h3>
                <p className="mt-4 leading-relaxed text-[var(--muted)]">
                  {project.summary}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--accent-dark)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 md:mt-auto md:pt-8">
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source for ${project.name} on GitHub`}
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-sm font-medium text-white transition hover:bg-[var(--accent-dark)] active:scale-[0.98]"
                  >
                    <Github size={16} aria-hidden /> View source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href="https://github.com/itzjunghwun"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex sm:hidden items-center justify-center gap-1 text-sm text-[var(--accent-dark)]"
        >
          More on GitHub <ArrowUpRight size={14} aria-hidden />
        </a>
      </motion.section>
    </main>
  );
}
