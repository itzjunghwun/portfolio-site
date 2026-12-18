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
              I&apos;m on the Apple &amp; Systems sales team at Micro Center. I
              started in operations as a customer service rep and moved to the
              sales floor in May 2026. On a given day I might set up a family
              with their first desktop, help a small business choose a batch of
              laptops, and talk a developer through how much memory they need to
              run AI models locally. I sell $300K&ndash;$400K in Systems a month
              and I&apos;m usually one of the top three associates in the store.
              A lot of the business customers I&apos;ve worked with come back to
              me when it&apos;s time to upgrade.
            </p>

            <p>
              Outside of work, basketball has been a constant. It&apos;s where I
              learned discipline and diligence: showing up for the same drills
              day after day, pushing through slumps, and staying determined
              when progress is slow. That habit of grinding until something
              clicks carries straight into how I write code. My favorite players
              are Kobe Bryant and Steph Curry, two completely different styles
              built on the same relentless work ethic.
            </p>

            <p>
              Music is the other big part of my life. I play acoustic, electric,
              and bass guitar, and I lead praise teams at churches. I also help
              train younger students on their instruments and gear, from
              building a pedalboard to dialing in the right tone. Leading a band
              and teaching students is where a lot of my leadership comes from:
              keeping a group together, explaining things simply, and helping
              people get better.
            </p>

            <p>
              When I&apos;m not on the court or playing, I&apos;m usually working
              out or keeping up with fashion and sneaker culture, whether
              that&apos;s tracking new releases or putting together a fit.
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
