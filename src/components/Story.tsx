export default function Story() {
  return (
    <section id="story" className="relative py-20 sm:py-28 bg-leaf-dark text-cream overflow-hidden">
      <div className="absolute inset-0 noise-bg opacity-30" />
      <div className="absolute -top-32 -right-20 w-[26rem] h-[26rem] rounded-full bg-turmeric/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative h-[420px]">
          <div className="absolute top-0 left-0 w-[70%] aspect-[4/5] rounded-3xl overflow-hidden border-4 border-cream rotate-[-4deg] shadow-2xl">
            <img
              src="https://images.pexels.com/photos/17086289/pexels-photo-17086289.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
              alt="Chef in action"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[60%] aspect-square rounded-3xl overflow-hidden border-4 border-cream rotate-[5deg] shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1435895/pexels-photo-1435895.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600"
              alt="Fresh spices"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 left-4 bg-turmeric text-ink font-display font-extrabold px-4 py-2 rounded-xl rotate-[-6deg] shadow-lg">
            Since 2019 · Sheelanagar
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="inline-block bg-turmeric text-ink font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Our Story
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl leading-[1.02] mb-6">
            Born in Andhra. <br />
            <span className="text-turmeric">Built for</span> the <br />
            healthy hustle.
          </h2>
          <p className="text-cream/85 text-lg leading-relaxed mb-5">
            Jaya Laxmi Healthy Foods started as a single dum-pot in Sheelanagar with one rule: <span className="text-turmeric font-bold">if it isn't hygienic, it doesn't leave the kitchen.</span> Today we serve students, IT workers, families & late-night biryani believers with the same obsession for flavor.
          </p>
          <p className="text-cream/75 leading-relaxed mb-8">
            We sweat the small stuff — aged basmati, real ghee, no MSG, hand-pounded masalas, and ingredients sourced fresh every single morning from Vizag markets.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { k: "100%", v: "Real Ghee" },
              { k: "0", v: "MSG / Colors" },
              { k: "Daily", v: "Fresh Sourcing" },
              { k: "5★", v: "Hygiene Audits" },
            ].map((b) => (
              <div key={b.v} className="bg-cream/10 border border-cream/20 rounded-2xl p-4">
                <div className="font-display font-extrabold text-2xl text-turmeric">{b.k}</div>
                <div className="text-xs uppercase tracking-wider text-cream/80 font-semibold">{b.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
