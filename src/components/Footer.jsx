const social = [
  { label: 'Instagram', href: 'https://instagram.com', handle: '@royalrajputana' },
  { label: 'Facebook', href: 'https://facebook.com', handle: 'Royal Rajputana Tours' },
  { label: 'YouTube', href: 'https://youtube.com', handle: 'Rajputana Journeys' },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[var(--color-royal-gold)]/40 bg-gradient-to-b from-[#0f1b2e] to-[#1a0e0a] py-12 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="font-display text-xl font-normal text-white">
              Royal Rajputana <span className="text-[var(--color-rajasthani-rani)]">Tours</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Authentic Rajasthan itineraries with royal hospitality — from the Aravallis to the Thar.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--color-royal-gold)]">
              Contact
            </h3>
            <address className="mt-3 text-sm not-italic leading-relaxed">
              MI Road, Jaipur, Rajasthan 302001
              <br />
              <a href="tel:+919876543210" className="hover:text-white">
                +91 98765 43210
              </a>
              <br />
              <a href="mailto:hello@royalrajputanatours.com" className="hover:text-white">
                hello@royalrajputanatours.com
              </a>
            </address>
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--color-royal-gold)]">
              Follow
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-white" target="_blank" rel="noreferrer">
                    {s.label} · {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Royal Rajputana Tours. All rights reserved.</p>
          <p>Placeholder images via Picsum · Built with React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
