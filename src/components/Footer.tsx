import { Mail, Github, Linkedin, Phone, ArrowUpRight } from "lucide-react";

const EMAIL = "itzjunghwun@gmail.com";
const PHONE_DISPLAY = "(470) 479-8399";
const PHONE_TEL = "+14704798399";

const contacts = [
  {
    href: `mailto:${EMAIL}`,
    label: "Email",
    value: EMAIL,
    icon: Mail,
    external: false,
  },
  {
    href: `tel:${PHONE_TEL}`,
    label: "Phone",
    value: PHONE_DISPLAY,
    icon: Phone,
    external: false,
  },
  {
    href: "https://linkedin.com/in/daniel-seog",
    label: "LinkedIn",
    value: "in/daniel-seog",
    icon: Linkedin,
    external: true,
  },
  {
    href: "https://github.com/itzjunghwun",
    label: "GitHub",
    value: "@itzjunghwun",
    icon: Github,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mt-24 md:mt-32 border-t border-[var(--border)] bg-white/25 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 md:py-20 grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div>
          <h2 className="text-3xl md:text-4xl tracking-tight mb-3">
            Let&apos;s connect
          </h2>
          <p className="text-[var(--muted)] max-w-sm leading-relaxed">
            I&apos;m always open to opportunities, collaborations, or just
            talking about tech.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {contacts.map(({ href, label, value, icon: Icon, external }) => (
            <li key={label} className={label === "Email" || label === "Phone" ? "sm:col-span-2" : ""}>
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex min-h-[64px] items-center gap-3 rounded-2xl glass px-4 py-3 transition hover:border-[var(--accent)] hover:shadow-sm active:scale-[0.99]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--background)] text-[var(--accent-dark)]">
                  <Icon size={18} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-wider text-[var(--muted)]">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-medium text-[var(--foreground)]">
                    {value}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="shrink-0 text-black/30 transition group-hover:text-[var(--accent-dark)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-[var(--muted)] flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} Daniel Seog</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
