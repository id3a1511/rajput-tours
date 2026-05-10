const destinations = [
  {
    name: 'Jaipur',
    description:
      'The Pink City — Amber Fort, Hawa Mahal, and bustling bazaars filled with crafts and gems.',
    image: 'https://picsum.photos/seed/jaipur-pink/800/600',
  },
  {
    name: 'Udaipur',
    description:
      'Romantic lakes, marble palaces, and sunset boat rides beneath the Aravalli hills.',
    image: 'https://picsum.photos/seed/udaipur-lake/800/600',
  },
  {
    name: 'Jodhpur',
    description:
      'The Blue City crowned by Mehrangarh Fort — spice markets and desert vistas.',
    image: 'https://picsum.photos/seed/jodhpur-blue/800/600',
  },
  {
    name: 'Jaisalmer',
    description:
      'Golden sandstone fortresses, camel trails, and starlit nights over the Thar Desert.',
    image: 'https://picsum.photos/seed/jaisalmer-desert/800/600',
  },
  {
    name: 'Ranthambore',
    description:
      'Royal Bengal tigers and ancient ruins — where jungle safari meets Rajput history.',
    image: 'https://picsum.photos/seed/ranthambore-tiger/800/600',
  },
];

export default function Destinations() {
  return (
    <section
      id="destinations"
      className="relative scroll-mt-24 overflow-hidden bg-white/90 py-16 backdrop-blur-[2px] sm:py-24"
    >
      <div className="rajasthani-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold-muted)]">
            Explore
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-royal-maroon)] sm:text-4xl">
            Key Destinations
          </h2>
          <p className="mt-4 text-stone-600">
            From royal capitals to tiger reserves — each stop tells a chapter of Rajputana glory.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((place) => (
            <li
              key={place.name}
              className="group overflow-hidden rounded-lg border-2 border-[var(--color-royal-maroon)]/10 bg-[var(--color-royal-cream)] shadow-[4px_4px_0_0_rgba(232,137,44,0.25)] transition hover:shadow-[6px_6px_0_0_rgba(28,53,88,0.15)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={place.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  width={800}
                  height={600}
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-[var(--color-royal-maroon)]">
                  {place.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{place.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
