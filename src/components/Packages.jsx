const packages = [
  {
    title: 'Golden Triangle + Rajasthan',
    duration: '12 days · 11 nights',
    price: '₹1,89,999',
    priceNote: 'per couple',
    description:
      'Delhi, Agra, Jaipur, Jodhpur, and Udaipur — Taj Mahal, forts, palaces, and curated heritage walks.',
    image: 'https://picsum.photos/seed/golden-triangle-raj/900/700',
  },
  {
    title: 'Desert Camping Safari',
    duration: '5 days · 4 nights',
    price: '₹52,499',
    priceNote: 'per person',
    description:
      'Jaisalmer dunes, camel safari, folk performances, and luxury camp stays beneath desert stars.',
    image: 'https://picsum.photos/seed/desert-camp-raj/900/700',
  },
  {
    title: 'Udaipur Lake Palace Tour',
    duration: '4 days · 3 nights',
    price: '₹78,999',
    priceNote: 'per couple',
    description:
      'Lake Pichola boat rides, City Palace, heritage hotels, and sunset rituals on the ghats.',
    image: 'https://picsum.photos/seed/lake-palace-udaipur/900/700',
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="scroll-mt-24 border-y border-[var(--color-royal-maroon)]/8 bg-[linear-gradient(180deg,var(--color-royal-cream)_0%,rgba(232,137,44,0.08)_40%,var(--color-rajasthani-sand-deep)_100%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold-muted)]">
            Curated Journeys
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-royal-maroon)] sm:text-4xl">
            Featured Tour Packages
          </h2>
          <p className="mt-4 text-stone-600">
            Transparent pricing, trusted drivers, and stays chosen for comfort and character.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.title}
              className="flex flex-col overflow-hidden rounded-lg border-2 border-[var(--color-royal-maroon)]/20 bg-white shadow-[6px_6px_0_0_rgba(28,53,88,0.12)]"
            >
              <div className="aspect-[16/11] overflow-hidden">
                <img
                  src={pkg.image}
                  alt=""
                  className="h-full w-full object-cover"
                  width={900}
                  height={700}
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-[var(--color-royal-maroon)]">
                  {pkg.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{pkg.description}</p>
                <p className="mt-4 text-sm font-medium text-stone-500">{pkg.duration}</p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-stone-100 pt-4">
                  <div>
                    <p className="font-display text-2xl font-bold text-[var(--color-royal-maroon)]">
                      {pkg.price}
                    </p>
                    <p className="text-xs text-stone-500">{pkg.priceNote}</p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[var(--color-royal-maroon)] to-[var(--color-royal-maroon-dark)] px-5 py-2.5 text-sm font-bold text-white shadow-md ring-1 ring-[var(--color-royal-gold)]/35 transition hover:brightness-110"
                  >
                    Book
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
