export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-[var(--color-royal-maroon)]/10 bg-[linear-gradient(180deg,#fff_0%,var(--color-royal-cream)_100%)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src="https://picsum.photos/seed/about-rajasthan-palace/900/700"
              alt=""
              className="rounded-lg border-2 border-[var(--color-royal-gold)]/30 object-cover shadow-[8px_8px_0_0_rgba(28,53,88,0.12)]"
              width={900}
              height={700}
              loading="lazy"
            />
            <div className="rajasthani-frame absolute -bottom-6 -right-4 max-w-xs rounded-lg bg-gradient-to-br from-[var(--color-royal-maroon)] to-[var(--color-royal-maroon-dark)] p-4 text-white shadow-lg sm:-right-6">
              <p className="font-display text-lg font-semibold text-[var(--color-royal-gold)]">
                15+ years
              </p>
              <p className="text-sm text-stone-200">Crafting bespoke Rajasthan experiences</p>
            </div>
          </div>
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold-muted)]">
              About us
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-royal-maroon)] sm:text-4xl">
              Rajasthan, told by locals who live its traditions
            </h2>
            <p className="mt-6 text-stone-600 leading-relaxed">
              Royal Rajputana Tours is a Rajasthan-focused travel agency built on relationships with
              heritage hotels, expert guides, and families who have welcomed travellers for
              generations. We design journeys that balance iconic landmarks with quiet lanes,
              festivals, and cuisine you will remember long after you return home.
            </p>
            <ul className="mt-8 space-y-3 text-stone-700">
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-royal-gold)]" />
                Private transfers and vetted drivers across the state
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-royal-gold)]" />
                Flexible itineraries — honeymoon, family, or photography-focused
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-royal-gold)]" />
                24/7 in-trip support from our Jaipur-based team
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
