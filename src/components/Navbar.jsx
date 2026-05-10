const navLinks = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#packages', label: 'Packages' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--color-royal-cream)]/95 shadow-[0_8px_30px_-12px_rgba(28,53,88,0.18)] backdrop-blur-md">
      <div
        className="h-1 w-full bg-gradient-to-r from-[var(--color-rajasthani-saffron)] via-[var(--color-royal-maroon)] to-[var(--color-rajasthani-rani)]"
        aria-hidden
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-[var(--color-royal-maroon)]/10 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="font-display text-lg font-semibold tracking-wide text-royal-maroon sm:text-xl">
          Royal Rajputana{' '}
          <span className="text-[var(--color-rajasthani-rani)]">Tours</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-stone-700 transition hover:text-[var(--color-royal-maroon)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#packages"
          className="hidden rounded-md bg-gradient-to-br from-[var(--color-royal-gold)] to-[var(--color-royal-gold-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-royal-maroon-dark)] shadow-md ring-1 ring-[var(--color-rajasthani-saffron)]/40 transition hover:brightness-105 sm:inline-block"
        >
          Book Now
        </a>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-[var(--color-royal-maroon)]/25 bg-white/60 px-3 py-2 text-sm font-semibold text-[var(--color-royal-maroon)] shadow-sm">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-52 rounded-xl border border-stone-200 bg-white py-2 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#packages"
              className="mx-2 mt-1 block rounded-md bg-gradient-to-br from-[var(--color-royal-gold)] to-[var(--color-royal-gold-muted)] px-3 py-2 text-center text-sm font-semibold text-[var(--color-royal-maroon-dark)]"
            >
              Book Now
            </a>
          </div>
        </details>
      </nav>
    </header>
  );
}
