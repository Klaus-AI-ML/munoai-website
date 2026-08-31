const nav = [
  { label: "Mindtraqk", href: "/mindtraqk" },
  { label: "About", href: "/about" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-lg font-bold tracking-tight">
              <span className="text-[color:var(--color-brand)]">muno</span>
              <span className="text-[color:var(--color-snow)]">ai</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[color:var(--color-mist)]">
              Mindtraqk is the AI workforce copilot that turns invisible work
              into measurable output.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--color-mist)]/70">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[color:var(--color-mist)] transition-colors duration-200 hover:text-[color:var(--color-brand)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--color-mist)]/70">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@munoai.com"
                  className="text-[color:var(--color-mist)] transition-colors duration-200 hover:text-[color:var(--color-brand)]"
                >
                  hello@munoai.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+918305878497"
                  className="text-[color:var(--color-mist)] transition-colors duration-200 hover:text-[color:var(--color-brand)]"
                >
                  +91 83058 78497
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[color:var(--color-line)] pt-8 text-xs text-[color:var(--color-mist)]/70 md:flex-row md:items-center md:justify-between">
          <p>
            Incubated at IIT Mandi iHub &amp; HCI Foundation · Backed by NVIDIA
            Inception
          </p>
          <p>© {new Date().getFullYear()} Muno AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
