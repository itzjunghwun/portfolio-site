"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-8 pt-[calc(var(--nav-height)+env(safe-area-inset-top)+2.5rem)] md:pt-[calc(var(--nav-height)+5rem)]">
      <div className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-16">
        <motion.aside {...fadeUp} transition={{ duration: 0.6 }}>
          <Image
            src="/images/profile.jpg"
            alt="Portrait of Daniel Seog"
            width={1000}
            height={1000}
            sizes="(min-width: 768px) 280px, 128px"
            className="h-32 w-32 rounded-full object-cover shadow-lg ring-4 ring-white md:sticky md:top-[calc(var(--nav-height)+2rem)] md:h-auto md:w-full md:rounded-3xl md:aspect-[4/5] md:object-[50%_30%]"
          />
        </motion.aside>

        <div className="max-w-2xl">
          <motion.h1
            className="text-4xl md:text-6xl tracking-tight mb-8"
            {...fadeUp}
            transition={{ duration: 0.6 }}
          >
            About me
          </motion.h1>

          <motion.div
            className="space-y-6 text-base sm:text-lg leading-relaxed text-[var(--muted)]"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p>
              I&apos;m a software developer with a Bachelor of Science in
              Computer Science from the University of Georgia, passionate about
              building clean, reliable software that solves real problems. I work across the stack, from polished interfaces
              to authentication and databases, using tools like Next.js,
              TypeScript, Tailwind, and Supabase to create scalable,
              user-friendly experiences.
            </p>

            <p>
              Right now I&apos;m a Retail Sales Associate for Apple &amp; Systems
              at Micro Center, after about two and a half years on the
              operations side as a customer service rep. Most days I&apos;m
              helping someone figure out which computer actually fits what they
              do, whether that&apos;s a family picking out their first home PC
              or a developer working out how much memory they need to run AI
              models locally. Turns out I&apos;m pretty good at it: I usually
              bring in $300K&ndash;$400K in Systems sales a month and regularly
              land in the store&apos;s top three by revenue. I also make sure
              people leave with the right security software and support plan,
              and a lot of my business customers come back to me when it&apos;s
              time to upgrade.
            </p>

            <p>
              Those conversations are where{" "}
              <a
                href="https://github.com/itzjunghwun/specmatch"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--espresso)] underline decoration-[var(--accent)]/50 underline-offset-4 transition hover:decoration-[var(--espresso)]"
              >
                SpecMatch
              </a>{" "}
              came from. Customers rarely ask for specs. They ask, &ldquo;Which
              one is right for me?&rdquo; So I built a tool that answers that.
            </p>

            <p>
              Away from the screen, I&apos;m a huge NBA fan, and I love getting
              out on the court to play basketball myself. That&apos;s where my
              competitive drive comes from, and it pushes me to keep improving
              at anything I take on.
            </p>

            <p>
              I also play acoustic, electric, and bass guitar. I love learning
              and talking about new gear, building pedalboards, and chasing the
              perfect tone.
            </p>

            <p className="text-[var(--foreground)]">
              I&apos;m eager for new opportunities and would love to connect.{" "}
              <a
                href="#contact"
                className="font-medium text-[var(--espresso)] underline decoration-[var(--accent)]/50 underline-offset-4 transition hover:decoration-[var(--espresso)]"
              >
                Let&apos;s talk
              </a>
              .
            </p>
          </motion.div>

          <motion.figure
            className="mt-12 rounded-2xl glass p-6 sm:p-8"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <blockquote className="font-serif text-xl sm:text-2xl leading-snug text-[var(--accent-dark)]">
              &ldquo;So whether you eat or drink or whatever you do, do it all
              for the glory of God.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-[var(--muted)]">
              1 Corinthians 10:31 (NIV)
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </main>
  );
}
