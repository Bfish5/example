export default function MasterBarberLanding() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-500 text-lg font-bold tracking-tight">
              MB
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.18em] uppercase text-amber-400">
                Master Barber
              </div>
              <p className="text-xs text-slate-400">Precision cuts. Classic style.</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-amber-300 transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-amber-300 transition-colors">
              About
            </a>
            <a href="#gallery" className="hover:text-amber-300 transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-amber-300 transition-colors">
              Reviews
            </a>
          </nav>

          <a
            href="#booking"
            className="rounded-full border border-amber-500 bg-amber-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-500/30 hover:bg-amber-400 transition-colors"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-900 bg-[radial-gradient(circle_at_top,_#1f2937,_#020617)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:py-24">
          <div className="flex-1 space-y-6">
            <p className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Now accepting new clients
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block text-slate-100">Where craft meets</span>
              <span className="block bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                classic barbering.
              </span>
            </h1>

            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              Master Barber offers precision cuts, hot towel shaves, and grooming services in a relaxed lounge atmosphere. 
              Walk out feeling sharp, confident, and completely taken care of.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="rounded-full bg-amber-500 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-500/40 hover:bg-amber-400 transition-colors"
              >
                Book an Appointment
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-700 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-100 hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                View Services
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div>
                <p className="font-semibold text-slate-200">10+ years</p>
                <p>of professional experience</p>
              </div>
              <div className="h-10 w-px bg-slate-700" />
              <div>
                <p className="font-semibold text-slate-200">5-star rated</p>
                <p>by local clients</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-500/40 via-amber-400/10 to-transparent blur" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/60 shadow-2xl">
                <div className="h-64 bg-[url('https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center" />
                <div className="space-y-3 p-4 text-xs sm:p-6 sm:text-sm">
                  <p className="font-semibold text-slate-100">The Master Chair</p>
                  <p className="text-slate-300">
                    Every detail matters. From the fade to the final styling, we tailor your look to your lifestyle and face structure.
                  </p>
                  <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-slate-400">Hours</p>
                      <p className="font-medium text-slate-100">Tue–Sat · 10am–7pm</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] uppercase tracking-wide text-slate-400">Location</p>
                      <p className="font-medium text-slate-100">Your City · Main Street</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100 sm:text-3xl">Signature Services</h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                A curated menu of modern and traditional services, designed to keep you sharp from Monday meetings to weekend nights out.
              </p>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-amber-400">
              Precision · Detail · Craft
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Master Cut</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Personalized consultation, scissor & clipper work, neck shave, and finished style using premium products.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-200">
                <span>$45</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">45 minutes</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-amber-500/70 bg-gradient-to-b from-slate-900 to-slate-950 p-5 shadow-[0_0_40px_rgba(245,158,11,0.2)]">
              <div>
                <div className="mb-2 inline-flex rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-300">
                  Most Popular
                </div>
                <h3 className="text-lg font-semibold text-slate-50">Cut & Hot Towel Shave</h3>
                <p className="mt-2 text-sm text-slate-200">
                  Classic straight razor shave with hot towel treatment, followed by our signature cut and styling.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-amber-200">
                <span>$70</span>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-amber-200/90">75 minutes</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Beard & Line-Up</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Detailed beard trim, shaping, and razor line-up to define your jawline and keep everything sharp.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-200">
                <span>$30</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">30 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10 md:grid-cols-[1.3fr,1fr] items-center">
          <div>
            <h2 className="text-2xl font-semibold text-slate-100 sm:text-3xl">The Master Behind the Chair</h2>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              Master Barber was founded on a simple idea: every man deserves a space where grooming feels like a ritual, not a chore. 
              With over a decade of experience in classic and contemporary barbering, we blend old-school techniques with modern styling.
            </p>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              From skin fades and textured crops to tailored beards and razor shaves, our focus is always on precision, comfort, and consistency.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-300">
              <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
                <p className="font-semibold text-slate-100">Certified Master Barber</p>
                <p className="mt-1 text-[11px] text-slate-400">Licensed & trained in advanced cutting and shaving techniques.</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
                <p className="font-semibold text-slate-100">Client-First Service</p>
                <p className="mt-1 text-[11px] text-slate-400">Appointments run on time, with attention to every detail.</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-64 w-full max-w-xs">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-slate-500/30 via-slate-800/40 to-transparent blur" />
            <div className="relative flex h-full flex-col justify-between rounded-3xl border border-slate-700 bg-slate-900/70 p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Est. 2015</p>
                <p className="mt-2 text-lg font-semibold text-slate-50">Classic Barbershop, Modern Edge</p>
              </div>
              <div className="space-y-2 text-sm text-slate-300">
                <p>✓ Complimentary neck clean-ups between cuts</p>
                <p>✓ Premium styling products available in-shop</p>
                <p>✓ Online booking and confirmations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100 sm:text-3xl">Shop & Style Gallery</h2>
              <p className="mt-2 text-sm text-slate-400">A glimpse into the chair, the shop, and the details that set us apart.</p>
            </div>
            <p className="hidden text-xs text-slate-500 md:block">More photos available on our social pages.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="h-44 bg-[url('https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center transition-transform duration-500 group-hover:scale-105" />
              <div className="p-3 text-xs text-slate-300">
                Clean fades & detailed blends
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="h-44 bg-[url('https://images.pexels.com/photos/3993447/pexels-photo-3993447.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center transition-transform duration-500 group-hover:scale-105" />
              <div className="p-3 text-xs text-slate-300">
                Traditional hot towel shaves
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="h-44 bg-[url('https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center transition-transform duration-500 group-hover:scale-105" />
              <div className="p-3 text-xs text-slate-300">
                A relaxed, modern shop vibe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100 sm:text-3xl">What Clients Are Saying</h2>
              <p className="mt-2 text-sm text-slate-400">
                Real words from regulars who trust Master Barber with their look, month after month.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-amber-300">
              <span className="text-lg">★★★★★</span>
              <span className="text-xs text-slate-300">Rated 5.0 on local reviews</span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-300">
              <p>
                "Best cut I've had in years. He took time to understand what I wanted and made suggestions that actually worked with my hair."
              </p>
              <p className="mt-4 text-xs font-semibold text-slate-100">— Alex R.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-300">
              <p>
                "The hot towel shave is an experience. Relaxing, professional, and I always leave feeling like a new man."
              </p>
              <p className="mt-4 text-xs font-semibold text-slate-100">— Marcus L.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-300">
              <p>
                "Cool, modern shop with an old-school level of care. Online booking is super convenient too."
              </p>
              <p className="mt-4 text-xs font-semibold text-slate-100">— Daniel K.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] items-center">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100 sm:text-3xl">Ready for your next cut?</h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Use the form to request an appointment time. We'll confirm your booking by text or email and get your spot in the chair locked in.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                <li>• Walk-ins welcome when available</li>
                <li>• Same-day appointments often open</li>
                <li>• Cash & major cards accepted</li>
              </ul>
            </div>

            <form className="space-y-4 rounded-2xl border border-amber-500/40 bg-slate-950/80 p-6 text-sm shadow-[0_0_40px_rgba(245,158,11,0.15)]">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Name</label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Phone</label>
                  <input
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Preferred Date</label>
                  <input
                    type="date"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Preferred Time</label>
                  <input
                    type="time"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Service</label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                >
                  <option>Master Cut</option>
                  <option>Cut &amp; Hot Towel Shave</option>
                  <option>Beard &amp; Line-Up</option>
                  <option>Full Grooming Package</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-slate-300">Notes</label>
                <textarea
                  rows={3}
                  placeholder="Anything specific you're looking for?"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                />
              </div>
              <button
                type="button"
                className="mt-2 w-full rounded-full bg-amber-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-950 hover:bg-amber-400 transition-colors"
              >
                Request Booking
              </button>
              <p className="pt-1 text-[11px] text-slate-400">
                By submitting, you agree to be contacted regarding your appointment time.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Master Barber. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>123 Main Street, Your City</span>
            <span>·</span>
            <span>(555) 123-4567</span>
            <span>·</span>
            <a href="mailto:info@masterbarber.com" className="hover:text-amber-300">
              info@masterbarber.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
