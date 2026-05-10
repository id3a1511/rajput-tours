const heroFortGallery = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Mehrangarh_Fort_at_Jodhpur%2C_Rajasthan%2C_India.jpg/960px-Mehrangarh_Fort_at_Jodhpur%2C_Rajasthan%2C_India.jpg',
    alt: 'Mehrangarh Fort rising above the city of Jodhpur, Rajasthan',
    caption: 'Mehrangarh · Jodhpur',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Amer_Fort%2CJaipur.jpg/960px-Amer_Fort%2CJaipur.jpg',
    alt: 'Amer Fort palace complex on the hills above Jaipur',
    caption: 'Amer Fort · Jaipur',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Jaisalmer_Fort%2C_India.jpg/960px-Jaisalmer_Fort%2C_India.jpg',
    alt: 'Golden sandstone walls of Jaisalmer Fort above the Thar Desert',
    caption: 'Sonar Qila · Jaisalmer',
  },
];

const heroBackgroundSrc =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Amer_Fort%2CJaipur%2CRajasthan%2CIndia.JPG/1920px-Amer_Fort%2CJaipur%2CRajasthan%2CIndia.JPG';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBackgroundSrc}
          alt="Amer Fort above Jaipur, Rajasthan — documentary photograph"
          className="h-full w-full object-cover object-[center_35%]"
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
        />
        {/* Indigo (Neel) + earth — keep text readable over fort photography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-royal-maroon-dark)]/94 via-[var(--color-royal-maroon)]/78 to-[#6b2f12]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,137,44,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(184,77,99,0.18),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='3' cy='3' r='1.2' fill='%23fff'/%3E%3C/svg%3E")`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[min(88vh,760px)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <p className="mb-3 font-display text-xs font-normal uppercase tracking-[0.35em] text-[var(--color-royal-gold)] drop-shadow sm:text-sm">
          Rajasthan · India
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-normal leading-tight tracking-wide text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
          Experience the Royal Heritage of Rajasthan
        </h1>
        <p className="mt-5 max-w-xl text-lg text-amber-50/95 sm:text-xl">
          Forts, palaces, lakes, and golden dunes — handcrafted itineraries with local experts who treat every guest like royalty.
        </p>

        {/* Fort photography strip */}
        <div className="mt-10 grid max-w-4xl grid-cols-3 gap-2 sm:gap-4">
          {heroFortGallery.map((photo) => (
            <figure
              key={photo.caption}
              className="group overflow-hidden rounded-lg border-2 border-white/25 bg-black/20 shadow-xl ring-1 ring-[var(--color-royal-gold)]/25 backdrop-blur-[2px]"
            >
              <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/11]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={960}
                  height={660}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="border-t border-white/15 bg-[var(--color-royal-maroon-dark)]/85 px-2 py-2 text-center font-display text-[0.65rem] font-normal uppercase tracking-wider text-[var(--color-royal-gold)] sm:text-xs">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#packages"
            className="inline-flex items-center justify-center rounded-md bg-gradient-to-br from-[var(--color-royal-gold)] to-[var(--color-royal-gold-muted)] px-8 py-3.5 text-base font-bold text-[var(--color-royal-maroon-dark)] shadow-xl ring-2 ring-[var(--color-rajasthani-saffron)]/30 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-royal-gold)]"
          >
            Explore Packages
          </a>
          <a
            href="#destinations"
            className="inline-flex items-center justify-center rounded-md border-2 border-[var(--color-royal-gold)]/90 bg-[var(--color-royal-maroon-dark)]/35 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-[var(--color-royal-maroon)]/50"
          >
            View Destinations
          </a>
        </div>
      </div>
    </section>
  );
}
