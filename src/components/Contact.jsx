export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 relative overflow-hidden border-t-4 border-[var(--color-royal-gold)] bg-gradient-to-b from-[var(--color-royal-maroon-dark)] via-[var(--color-royal-maroon)] to-[#171018] py-16 text-white sm:py-24"
    >
      <div className="rajasthani-dots pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-royal-gold)]">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Plan your royal escape</h2>
          <p className="mt-4 text-stone-300">
            Share your dates and interests — we will respond within one business day with a tailored
            proposal.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--color-royal-gold)]">
                Office
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-200">
                MI Road, Jaipur
                <br />
                Rajasthan 302001, India
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--color-royal-gold)]">
                Phone & email
              </h3>
              <p className="mt-2 text-sm text-stone-200">
                <a href="tel:+919876543210" className="hover:text-white">
                  +91 98765 43210
                </a>
                <br />
                <a href="mailto:hello@royalrajputanatours.com" className="hover:text-white">
                  hello@royalrajputanatours.com
                </a>
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--color-royal-gold)]">
                Hours
              </h3>
              <p className="mt-2 text-sm text-stone-200">Mon–Sat: 9:00–19:00 IST · Sun: by appointment</p>
            </div>
          </div>

          <form
            className="lg:col-span-3 grid gap-5 rounded-2xl border border-white/10 bg-white p-6 text-stone-800 shadow-xl sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-stone-700">
                Name
                <input
                  type="text"
                  name="name"
                  required
                  className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/30 focus:ring-2"
                  placeholder="Your full name"
                  autoComplete="name"
                />
              </label>
              <label className="block text-sm font-medium text-stone-700">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/30 focus:ring-2"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="block text-sm font-medium text-stone-700">
              Message
              <textarea
                name="message"
                rows={4}
                className="mt-2 w-full resize-y rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none ring-[var(--color-royal-maroon)]/30 focus:ring-2"
                placeholder="Travel dates, group size, must-see places…"
              />
            </label>
            <button
              type="submit"
              className="inline-flex justify-center rounded-md bg-gradient-to-br from-[var(--color-royal-gold)] to-[var(--color-royal-gold-muted)] px-8 py-3.5 text-base font-bold text-[var(--color-royal-maroon-dark)] shadow-lg ring-1 ring-white/20 transition hover:brightness-110 sm:w-auto sm:self-start"
            >
              Send enquiry
            </button>
            <p className="text-xs text-stone-500">
              This demo form does not send mail — wire it to your backend or form service when you go live.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
