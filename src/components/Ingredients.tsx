const items = [
  {
    title: "Aged Basmati",
    desc: "12-month aged, long-grain. The reason our biryani never clumps.",
    img: "https://images.pexels.com/photos/4113915/pexels-photo-4113915.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=500",
    tag: "Punjab",
  },
  {
    title: "Hand-Pounded Masalas",
    desc: "Whole spices, daily roasted & stone-pounded. Zero shortcuts.",
    img: "https://images.pexels.com/photos/1435895/pexels-photo-1435895.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=500",
    tag: "In-house",
  },
  {
    title: "Coastal Seafood",
    desc: "Vizag harbour fresh. Prawns, fish — into the kitchen by 7am.",
    img: "https://images.pexels.com/photos/14537690/pexels-photo-14537690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=500",
    tag: "Vizag Harbor",
  },
  {
    title: "Farm-Fresh Veg",
    desc: "Picked yesterday, plated today. Direct from Andhra farmers.",
    img: "https://images.pexels.com/photos/29124850/pexels-photo-29124850.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=500",
    tag: "Local",
  },
];

export default function Ingredients() {
  return (
    <section id="ingredients" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-20 -left-20 w-80 h-80 bg-turmeric/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-terracotta text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            🌱 From farm to flame
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-ink">
            We source like <span className="text-terracotta">grandma would.</span>
          </h2>
          <p className="mt-4 text-ink-soft max-w-2xl mx-auto">
            Healthy starts long before the stove. Here's where every ingredient comes from.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="group bg-cream-50 rounded-3xl overflow-hidden border border-ink/10 hover:shadow-2xl hover:-translate-y-1 transition-all"
              style={{ transform: `rotate(${i % 2 === 0 ? "-1" : "1"}deg)` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <img src={it.img} alt={it.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute top-3 left-3 bg-cream/90 text-ink font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
                  {it.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-extrabold text-lg text-ink mb-1.5">{it.title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Healthy but tasty banner */}
        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          <div className="bg-leaf text-cream rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-cream/10 blur-2xl" />
            <div className="relative">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="font-display font-black text-3xl sm:text-4xl leading-tight mb-3">
                Healthy <span className="italic">but</span> tasty.
              </h3>
              <p className="text-cream/85 leading-relaxed">
                Real ghee instead of palm oil. Hand-ground masala instead of MSG. Portions that actually fill you up. The "healthy" tax? We don't charge it.
              </p>
            </div>
          </div>
          <div className="bg-turmeric text-ink rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-60 h-60 rounded-full bg-terracotta/20 blur-2xl" />
            <div className="relative">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="font-display font-black text-3xl sm:text-4xl leading-tight mb-3">
                Portion value, on point.
              </h3>
              <p className="text-ink-soft leading-relaxed">
                A student plate. A worker's lunch. A weekend family feast. Same value, same care — your money goes a long way at Jaya Laxmi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
