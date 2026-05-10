const tourImages = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Amer_Fort%2CJaipur%2CRajasthan%2CIndia.JPG/1280px-Amer_Fort%2CJaipur%2CRajasthan%2CIndia.JPG',
    alt: 'Amer Fort palace and ramparts above Jaipur, Rajasthan',
    caption: 'Jaipur · Amber Fort',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Lake_Pichola%2C_Udaipur%2C_20191206_1220_6825.jpg/1280px-Lake_Pichola%2C_Udaipur%2C_20191206_1220_6825.jpg',
    alt: 'Lake Pichola with palaces and ghats in Udaipur',
    caption: 'Udaipur · Lake Pichola',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Hawa_Mahal_Jaipur%2C_Rajasthan.jpg/1280px-Hawa_Mahal_Jaipur%2C_Rajasthan.jpg',
    alt: 'Hawa Mahal palace façade in the Pink City of Jaipur',
    caption: 'Jaipur · Pink City',
  },
];

const itineraryDays = [
  {
    day: 1,
    title: 'Arrival in Jaipur',
    detail:
      'Private airport or railway transfer to your heritage hotel. Evening briefing with your tour captain followed by a welcome dinner featuring Rajasthani thali.',
  },
  {
    day: 2,
    title: 'Amer Fort & Nahargarh',
    detail:
      'Sunrise or morning visit to Amer Fort with licensed guide, Jeep or elephant ascent option. Continue to Jaigarh Fort or Nahargarh for panoramic Pink City views.',
  },
  {
    day: 3,
    title: 'Pink City treasures',
    detail:
      'Hawa Mahal photo stop, City Palace complex, Jantar Mantar observatory, and curated walk through Johari and Tripolia bazaars with time for lacquerware and jewels.',
  },
  {
    day: 4,
    title: 'Jaipur to Udaipur',
    detail:
      'Scenic drive into the Aravallis (approx. 6–7 hours) with comfort stops. Optional lunch at a restored fort hotel en route. Evening arrival and lakeside sundowners.',
  },
  {
    day: 5,
    title: 'Udaipur palaces & ghats',
    detail:
      'City Palace museums and Crystal Gallery, Jagdish Temple, then a shared or private boat on Lake Pichola with views of Jag Mandir and the floating façades.',
  },
  {
    day: 6,
    title: 'Royal gardens & sunset',
    detail:
      'Saheliyon-ki-Bari gardens, vintage car collection at the palace, and sunset from Monsoon Palace or a rooftop overlooking the old city lights.',
  },
  {
    day: 7,
    title: 'Departure from Udaipur',
    detail:
      'Leisurely breakfast and last-minute lakeside stroll. Timely transfer to Maharana Pratap Airport or railway station for your onward journey.',
  },
];

const inclusions = [
  'Heritage hotels in Jaipur & Udaipur — twin or double sharing',
  'Daily breakfast at hotels',
  'Jeep safari experience (routing confirmed at booking — seasonal alternatives offered)',
  'Licensed guides for Amer Fort, Jaipur City Palace, Udaipur City Palace & Lake itinerary',
  'Private AC vehicle with chauffeur for all transfers on the tour',
  'Boat ride on Lake Pichola (shared boat unless upgraded)',
  'Monument entry fees as per listed itinerary',
  'Meet-and-greet assistance on arrival and departure',
];

const exclusions = [
  'International / domestic flights and rail tickets',
  'Lunches and dinners unless specified',
  'Camera / video fees at monuments',
  'Personal expenses, laundry, telephone, beverages',
  'Travel insurance (strongly recommended)',
  'GST / taxes as applicable — quoted separately on invoice',
  'Anything not mentioned under Inclusions',
];

export default function TourItinerary() {
  return (
    <section
      id="classic-rajasthan-tour"
      className="scroll-mt-24 border-y border-[var(--color-royal-maroon)]/10 bg-[linear-gradient(165deg,#fffefb_0%,var(--color-royal-cream)_35%,rgba(232,137,44,0.06)_70%,var(--color-rajasthani-sand-deep)_100%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="relative overflow-hidden rounded-2xl border-2 border-[var(--color-royal-gold)]/25 bg-white shadow-[0_25px_60px_-15px_rgba(28,53,88,0.2)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(212,175,55,0.12),transparent_50%)]" />
          <div className="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-royal-gold-muted)]">
                  Signature journey · 7 days / 6 nights
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-royal-maroon)] sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                  Classic Rajasthan
                </h2>
                <p className="mt-4 text-base leading-relaxed text-stone-600">
                  Jaipur’s forts and bazaars meet Udaipur’s lakes and marble palaces — a week of royal
                  stays, guided storytelling, and golden-hour moments crafted for discerning travellers.
                </p>
              </div>
              <div className="shrink-0 rounded-2xl border border-[var(--color-royal-gold)]/35 bg-[var(--color-royal-maroon)] px-8 py-6 text-center shadow-inner">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-royal-gold)]">
                  From
                </p>
                <p className="font-display mt-1 text-4xl font-bold text-white sm:text-5xl">₹2,24,999</p>
                <p className="mt-1 text-sm text-stone-300">per couple · taxes extra</p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {tourImages.map((img) => (
                <figure
                  key={img.caption}
                  className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="border-t border-stone-200/80 bg-white px-3 py-2 text-center font-display text-xs font-semibold uppercase tracking-wider text-[var(--color-royal-maroon)]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </header>

        {/* Timeline */}
        <div className="mt-16 lg:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold-muted)]">
              Your week at a glance
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-royal-maroon)] sm:text-3xl">
              Day-by-day itinerary
            </h3>
          </div>

          <div className="relative mx-auto mt-12 max-w-3xl">
            <div
              className="absolute left-[1.375rem] top-4 bottom-4 w-px bg-gradient-to-b from-[var(--color-royal-gold)] via-[var(--color-royal-maroon)]/35 to-[var(--color-royal-gold)] sm:left-6"
              aria-hidden
            />
            <ol className="relative space-y-10">
              {itineraryDays.map((item) => (
                <li key={item.day} className="relative pl-14 sm:pl-16">
                  <span
                    className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--color-royal-gold)] bg-white shadow-md ring-4 ring-[var(--color-royal-cream)] sm:h-12 sm:w-12"
                    aria-hidden
                  >
                    <span className="font-display text-sm font-bold text-[var(--color-royal-maroon)]">
                      {item.day}
                    </span>
                  </span>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-royal-gold-muted)]">
                    Day {item.day}
                  </p>
                  <div className="mt-3 rounded-2xl border border-stone-200/90 bg-white/95 p-5 shadow-md backdrop-blur-sm sm:p-6">
                    <h4 className="font-display text-lg font-semibold text-[var(--color-royal-maroon)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Inclusions / Exclusions */}
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-2xl border-2 border-[var(--color-royal-maroon)]/12 bg-white p-8 shadow-[4px_4px_0_0_rgba(232,137,44,0.2)]">
            <h3 className="font-display text-xl font-bold text-[var(--color-royal-maroon)]">
              Inclusions
            </h3>
            <p className="mt-2 text-sm text-stone-500">
              Hotels, breakfast, safari slot, guided tours, and transport as listed.
            </p>
            <ul className="mt-6 space-y-3">
              {inclusions.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-stone-700">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-royal-gold)]"
                    aria-hidden
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-[var(--color-royal-maroon)]/10 bg-stone-50/90 p-8 shadow-inner">
            <h3 className="font-display text-xl font-bold text-stone-800">Exclusions</h3>
            <p className="mt-2 text-sm text-stone-500">Plan ahead for items not covered in the package.</p>
            <ul className="mt-6 space-y-3">
              {exclusions.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-stone-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-stone-400" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking form */}
        <div className="mt-16 rounded-2xl border-2 border-[var(--color-royal-gold)]/40 bg-gradient-to-br from-[var(--color-royal-maroon)] via-[var(--color-royal-maroon)] to-[var(--color-royal-maroon-dark)] p-8 shadow-2xl sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold)]">
              Reserve your dates
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Booking inquiry · Classic Rajasthan
            </h3>
            <p className="mt-3 text-sm text-stone-300">
              Our concierge team will confirm availability and send a detailed quotation within one business day.
            </p>
          </div>

          <form
            className="mx-auto mt-10 grid max-w-3xl gap-5 rounded-2xl bg-white p-6 text-left shadow-xl sm:grid-cols-2 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="block text-sm font-medium text-stone-700 sm:col-span-1">
              Full name
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                placeholder="As on passport / ID"
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/25 transition focus:border-[var(--color-royal-maroon)] focus:ring-2"
              />
            </label>
            <label className="block text-sm font-medium text-stone-700 sm:col-span-1">
              Email
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/25 transition focus:border-[var(--color-royal-maroon)] focus:ring-2"
              />
            </label>
            <label className="block text-sm font-medium text-stone-700 sm:col-span-1">
              Phone
              <input
                type="tel"
                name="phone"
                required
                autoComplete="tel"
                placeholder="+91 …"
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/25 transition focus:border-[var(--color-royal-maroon)] focus:ring-2"
              />
            </label>
            <label className="block text-sm font-medium text-stone-700 sm:col-span-1">
              Number of travelers
              <input
                type="number"
                name="travelers"
                required
                min={1}
                max={20}
                placeholder="2"
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/25 transition focus:border-[var(--color-royal-maroon)] focus:ring-2"
              />
            </label>
            <label className="block text-sm font-medium text-stone-700 sm:col-span-2">
              Preferred start date
              <input
                type="date"
                name="startDate"
                required
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/25 transition focus:border-[var(--color-royal-maroon)] focus:ring-2"
              />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-md bg-gradient-to-br from-[var(--color-royal-gold)] to-[var(--color-royal-gold-muted)] py-4 text-base font-bold tracking-wide text-[var(--color-royal-maroon-dark)] shadow-lg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-royal-gold)] sm:w-auto sm:px-12"
              >
                Submit inquiry
              </button>
              <p className="mt-4 text-center text-xs text-stone-500 sm:text-left">
                Demo form — connect to your CRM or email endpoint before taking live bookings.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
