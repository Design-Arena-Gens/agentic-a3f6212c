const menuItems = [
  {
    name: "Velvet Rosé",
    description: "Almond sponge, raspberry preserve, rose mascarpone silk.",
    price: "$78",
    highlight: "Signature best-seller",
  },
  {
    name: "Lemon Honey Thyme",
    description: "Citrus chiffon layered with whipped lemon curd and local honey.",
    price: "$72",
  },
  {
    name: "Midnight Ganache",
    description: "Dark chocolate génoise, burnt caramel, espresso ganache.",
    price: "$86",
  },
  {
    name: "Golden Hazelnut Praline",
    description: "Feuilletine crunch, praline diplomat cream, roasted hazelnuts.",
    price: "$84",
  },
  {
    name: "Amaretto Fig Reverie",
    description: "Poached black mission figs, almond cake, marzipan glaze.",
    price: "$88",
  },
  {
    name: "Caramelized Pear Chiffon",
    description: "Brown butter chiffon, pear compote, vanilla bean chantilly.",
    price: "$80",
  },
];

const milestones = [
  { label: "Small-batch per week", value: "12" },
  { label: "Celebrations served", value: "480+" },
  { label: "Seasonal flavors", value: "18" },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute left-1/2 top-[-25%] z-[-1] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent-soft/60 blur-3xl" />
      <header className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 lg:gap-24 lg:px-12 lg:pb-32 lg:pt-28">
        <div>
          <span className="inline-flex items-center rounded-full border border-border-soft bg-white/70 px-4 py-2 text-sm font-medium uppercase tracking-[0.14em] text-slate-500 shadow-sm backdrop-blur">
            Nivora Home Bakery
          </span>
          <h1 className="mt-8 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Handcrafted cakes that capture{" "}
            <span className="text-accent">every chapter</span> of your story.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Partners in both life and craft, Nora and Victor blend pastry artistry
            with flavor engineering to create cakes that feel as thoughtful as the
            moments they celebrate. From intimate elopements to milestone brunches,
            we design bakes meant to be remembered.
          </p>
          <div className="mt-10 flex flex-col items-stretch gap-4 text-sm font-medium sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="rounded-full bg-accent px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-lg shadow-accent/20 transition hover:-translate-y-1 hover:bg-accent/90"
            >
              Plan Your Cake
            </a>
            <a
              href="#menu"
              className="rounded-full border border-accent px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.24em] text-accent transition hover:bg-accent/10"
            >
              Explore Menu
            </a>
          </div>
          <dl className="mt-16 grid gap-8 sm:grid-cols-3">
            {milestones.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-transparent bg-white/70 px-6 py-6 text-center shadow-sm backdrop-blur transition hover:border-accent/20 hover:shadow-lg"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                  {item.label}
                </dt>
                <dd className="mt-3 text-3xl font-semibold text-slate-900">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute inset-x-0 top-12 -z-10 h-72 rounded-[3rem] bg-gradient-to-br from-white/80 via-accent-soft/60 to-white blur-3xl" />
          <div className="relative overflow-hidden rounded-[3rem] border border-white/60 bg-white/80 p-10 shadow-[0_40px_80px_-40px_rgb(192_99_124/65%)] backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-2xl">
                <span role="img" aria-label="cake">
                  🍰
                </span>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400">
                  This week&apos;s tasting flight
                </p>
                <p className="text-lg font-medium text-slate-900">
                  Nora&apos;s curated trio
                </p>
              </div>
            </div>
            <ul className="mt-8 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3 rounded-2xl bg-cream/70 p-4">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                Pistachio sponge, bergamot cream, salted honey drizzle.
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-cream/70 p-4">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                Roasted strawberry compote with elderflower diplomat.
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-cream/70 p-4">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                Tahitian vanilla chiffon, brown butter crumble finish.
              </li>
            </ul>
            <div className="mt-10 rounded-2xl border border-dashed border-accent/40 p-6 text-sm text-slate-600">
              <p className="font-medium text-slate-900">
                Victor&apos;s pairing note
              </p>
              <p className="mt-2 leading-relaxed">
                Best enjoyed with cold-brewed jasmine tea or your favorite brut
                sparkling; the floral notes lift the nuttiness beautifully.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section
        id="menu"
        className="relative border-y border-white/50 bg-white/70 py-20 backdrop-blur md:py-28"
      >
        <div className="absolute left-12 top-16 hidden h-32 w-32 rounded-full border border-accent/20 sm:block" />
        <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent">
                The Menu
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Modern classics with seasonal soul
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              We bake to order in our Clearwater kitchen. Two weeks&apos; notice
              keeps each layer at its freshest and lets us tailor flourishes to your
              celebration.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {menuItems.map((item) => (
              <article
                key={item.name}
                className="group relative overflow-hidden rounded-3xl border border-border-soft bg-white/80 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-sm font-semibold text-accent">
                    {item.price}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                {item.highlight ? (
                  <span className="mt-6 inline-flex items-center rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                    {item.highlight}
                  </span>
                ) : null}
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/5 transition group-hover:scale-150" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto max-w-6xl px-6 py-24 md:px-8 lg:px-12 lg:py-32"
      >
        <div className="grid gap-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent">
              About Nivora
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              A duet of craft and intuition
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Nora spent a decade in boutique patisseries, chasing the perfect
              meringue and developing a love for sculptural buttercream finishes.
              Victor honed his palate as a beverage chemist, mapping flavor curves
              and understanding the science of aroma. Together, they founded Nivora
              to bring storytelling back to cakes.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-border-soft bg-white/80 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">
                  Nora · Pastry Visionary
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  Designs each tier with hand-painted finishes, delicate wafer
                  florals, and textures inspired by textiles and architecture.
                </p>
              </div>
              <div className="rounded-3xl border border-border-soft bg-white/80 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">
                  Victor · Flavor Architect
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  Balances sweetness with layers of acidity, warmth, and depth so
                  every slice lingers beyond the last toast.
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[3rem] border border-border-soft bg-white/70 p-10 shadow-[0_30px_60px_-40px_rgb(113_63_18/45%)]">
            <div className="absolute inset-x-8 top-0 h-32 -translate-y-1/2 rounded-full bg-accent/20 blur-2xl" />
            <blockquote className="relative text-lg font-medium text-slate-800">
              “They translated our vows into a cake—layers for how we met, the
              cities we love, the timbre of our favorite song. It felt like tasting
              our own story.”
            </blockquote>
            <cite className="mt-6 block text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              — Mae & Elijah, June Garden Wedding
            </cite>
            <div className="mt-10 rounded-2xl border border-dashed border-accent/40 p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Collaboration ritual</p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                  Moodboard + flavor story consultation (virtual or in-studio).
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                  Bespoke tasting flight shipped or collected curbside.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                  Delivery and tablescape styling on the day-of celebration.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative border-t border-white/40 bg-gradient-to-b from-white/60 to-cream py-24 backdrop-blur md:py-32"
      >
        <div className="absolute right-10 top-10 hidden h-24 w-24 rounded-full border border-accent/30 sm:block" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-8 lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Tell us about your celebration
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Share your date, guest count, and any inspiration. We&apos;ll curate a
              tasting flight and sketch concepts that honor your story within 48
              hours.
            </p>
            <div className="mt-10 space-y-4 text-sm text-slate-600">
              <p className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
                  ✉️
                </span>
                <a
                  className="underline decoration-accent/40 underline-offset-4 transition hover:text-accent"
                  href="mailto:orders@nivorabakery.com"
                >
                  orders@nivorabakery.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
                  📞
                </span>
                <a
                  className="underline decoration-accent/40 underline-offset-4 transition hover:text-accent"
                  href="tel:+17275501574"
                >
                  +1 (727) 550-1574
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
                  📸
                </span>
                <a
                  className="underline decoration-accent/40 underline-offset-4 transition hover:text-accent"
                  href="https://instagram.com/nivorabakery"
                >
                  @nivorabakery
                </a>
              </p>
            </div>
            <p className="mt-12 text-xs uppercase tracking-[0.32em] text-slate-400">
              Limited weekend delivery across Tampa Bay & St. Pete.
            </p>
          </div>
          <div className="rounded-[3rem] border border-border-soft bg-white/80 p-10 shadow-lg shadow-accent/10 backdrop-blur">
            <form
              className="space-y-6"
              action="mailto:orders@nivorabakery.com"
              method="post"
              encType="text/plain"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Name
                </label>
                <input
                  type="text"
                  name="Name"
                  required
                  className="mt-2 w-full rounded-2xl border border-border-soft bg-cream/80 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="How should we address you?"
                />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    required
                    className="mt-2 w-full rounded-2xl border border-border-soft bg-cream/80 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="Event Date"
                    className="mt-2 w-full rounded-2xl border border-border-soft bg-cream/80 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Occasion
                </label>
                <input
                  type="text"
                  name="Occasion"
                  className="mt-2 w-full rounded-2xl border border-border-soft bg-cream/80 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="Wedding, anniversary, brunch..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Tell us everything
                </label>
                <textarea
                  name="Details"
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-border-soft bg-cream/80 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="Palette, flavors you love, guest count, inspiration..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-lg shadow-accent/25 transition hover:-translate-y-1 hover:bg-accent/90"
              >
                Send Tasting Request
              </button>
              <p className="text-xs text-slate-500">
                We reply within two business days. For rush orders under 5 days,
                call us directly.
              </p>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/40 bg-white/70 py-12 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-sm text-slate-500 md:flex-row md:justify-between md:text-left">
          <p className="font-medium text-slate-700">
            © {new Date().getFullYear()} Nivora Home Bakery. Baked in Clearwater,
            Florida.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#menu"
              className="uppercase tracking-[0.3em] text-slate-500 transition hover:text-accent"
            >
              Menu
            </a>
            <a
              href="#about"
              className="uppercase tracking-[0.3em] text-slate-500 transition hover:text-accent"
            >
              About
            </a>
            <a
              href="#contact"
              className="uppercase tracking-[0.3em] text-slate-500 transition hover:text-accent"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
