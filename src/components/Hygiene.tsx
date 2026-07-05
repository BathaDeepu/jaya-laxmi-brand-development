const steps = [
  {
    n: "01",
    emoji: "🧼",
    title: "Sanitized Kitchens",
    desc: "Every station deep-cleaned 3× daily. Stainless steel everywhere, gloves on always.",
  },
  {
    n: "02",
    emoji: "🌿",
    title: "Fresh-Today Sourcing",
    desc: "Veggies, meat & seafood arrive from Vizag markets before sunrise. Nothing sits.",
  },
  {
    n: "03",
    emoji: "🔍",
    title: "Triple Quality Check",
    desc: "Sourcing → Prep → Plating. Three independent checks before any dish leaves.",
  },
  {
    n: "04",
    emoji: "🌡️",
    title: "Cold-Chain Storage",
    desc: "Separate cold zones for veg, non-veg & dairy. Temperature logged hourly.",
  },
  {
    n: "05",
    emoji: "👨‍🍳",
    title: "Certified Chefs",
    desc: "FSSAI-trained team. Hairnets, masks, gloves — every shift, no shortcuts.",
  },
  {
    n: "06",
    emoji: "📦",
    title: "Sealed Packaging",
    desc: "Tamper-proof boxes & food-grade liners for every takeaway & delivery.",
  },
];

export default function Hygiene() {
  return (
    <section id="hygiene" className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="inline-block bg-leaf text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Behind the Pass
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-ink leading-[1.02]">
              Hygiene isn't a feature. <br />
              <span className="text-leaf-dark">It's the recipe.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-soft text-lg">
            We film our kitchen. We invite you in. Six checkpoints, zero compromises — that's how you turn comfort food into <span className="text-terracotta font-semibold">trust food</span>.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative bg-cream rounded-3xl p-6 border border-ink/10 hover:border-leaf hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-7xl font-display font-black text-leaf/10 group-hover:text-leaf/20 transition">
                {s.n}
              </div>
              <div className="relative">
                <div className="w-14 h-14 grid place-items-center rounded-2xl bg-turmeric/20 text-3xl mb-4 group-hover:bg-turmeric group-hover:scale-110 transition">
                  {s.emoji}
                </div>
                <h3 className="font-display font-extrabold text-xl text-ink mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-12 bg-ink text-cream rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-center gap-6 justify-between overflow-hidden relative">
          <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-leaf/20 blur-3xl" />
          <div className="relative">
            <div className="font-display font-extrabold text-2xl sm:text-3xl">
              Wanna tour the kitchen? 👀
            </div>
            <p className="text-cream/70 mt-1">
              Walk-in audits welcome. We have nothing to hide — just spices to share.
            </p>
          </div>
          <a
            href="#contact"
            className="relative inline-flex items-center gap-2 bg-turmeric text-ink font-bold px-6 py-3 rounded-full hover:bg-turmeric-dark transition"
          >
            Plan a Visit →
          </a>
        </div>
      </div>
    </section>
  );
}
