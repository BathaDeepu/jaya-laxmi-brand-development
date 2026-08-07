import { useState } from "react";
import { menu } from "../data/menu";

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="py-20 sm:py-28 relative">
      <div className="absolute top-32 right-0 w-72 h-72 bg-terracotta/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-block bg-ink text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              📋 The Full Menu
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-ink leading-[1.02]">
              Pick your <span className="text-terracotta">vibe.</span>
            </h2>
          </div>
          <a
            href="https://wa.me/917794916742"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-end inline-flex items-center gap-2 bg-leaf text-cream font-bold px-5 py-2.5 rounded-full hover:bg-leaf-dark transition"
          >
            💬 Order Now
          </a>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`shrink-0 px-4 py-2.5 rounded-full font-semibold text-sm transition whitespace-nowrap border-2 ${
                active === c.id
                  ? "bg-ink text-cream border-ink"
                  : "bg-cream-50 text-ink-soft border-ink/10 hover:border-ink/40"
              }`}
            >
              <span className="mr-1">{c.emoji}</span>
              {c.title}
            </button>
          ))}
        </div>

        {/* Active category */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Header card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl overflow-hidden border border-ink/10 bg-cream-50">
              {current.image ? (
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-turmeric to-terracotta grid place-items-center text-7xl">
                  {current.emoji}
                </div>
              )}
              <div className="p-6">
                <div className="text-3xl mb-2">{current.emoji}</div>
                <h3 className="font-display font-extrabold text-2xl text-ink mb-2">{current.title}</h3>
                <p className="text-sm text-ink-soft">{current.subtitle}</p>
                <div className="mt-4 flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 bg-leaf/10 text-leaf-dark font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 bg-leaf rounded-full" /> Veg
                  </span>
                  <span className="inline-flex items-center gap-1 bg-terracotta/10 text-terracotta-dark font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 bg-terracotta rounded-full" /> Non-Veg
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dish list */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-3">
              {current.dishes.map((d, i) => (
                <div
                  key={i}
                  className="group flex items-start justify-between gap-4 bg-cream-50 hover:bg-cream border border-ink/10 hover:border-ink/30 rounded-2xl p-4 transition"
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span
                      className={`mt-1 w-4 h-4 rounded-sm border-2 grid place-items-center shrink-0 ${
                        d.tag === "veg"
                          ? "border-leaf"
                          : "border-terracotta"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          d.tag === "veg" ? "bg-leaf" : "bg-terracotta"
                        }`}
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h4 className="font-semibold text-ink leading-tight">{d.name}</h4>
                        {d.signature && (
                          <span className="text-[9px] uppercase tracking-widest font-bold bg-turmeric text-ink px-1.5 py-0.5 rounded">
                            ★ Signature
                          </span>
                        )}
                        {d.hot && (
                          <span className="text-[9px] uppercase tracking-widest font-bold bg-terracotta text-cream px-1.5 py-0.5 rounded">
                            🔥 Hot
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="font-display font-extrabold text-lg text-ink whitespace-nowrap">
                    ₹{d.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
