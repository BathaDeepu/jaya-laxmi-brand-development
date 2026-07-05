export default function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute -top-20 -right-20 w-[28rem] h-[28rem] rounded-full bg-turmeric/30 blur-3xl" />
      <div className="absolute top-40 -left-32 w-[24rem] h-[24rem] rounded-full bg-leaf/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Marquee bar */}
        <div className="mb-8 overflow-hidden bg-ink rounded-full py-2.5">
          <div className="flex marquee whitespace-nowrap text-cream font-display font-bold uppercase tracking-wider text-sm">
            {Array(2).fill(0).map((_, i) => (
              <div key={i} className="flex shrink-0">
                {["🍛 Slow-Dum Biryani", "✨ Real Ghee", "🌿 No MSG", "🔥 Andhra Heat", "🥬 Fresh Daily", "💚 Healthy + Tasty", "🍗 Tandoor Smoked", "🚀 Hot & Fast"].map((t, j) => (
                  <span key={`${i}-${j}`} className="px-6">{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <div className="inline-flex items-center gap-2 bg-cream-50 border border-ink/10 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-leaf-dark mb-6">
              <span className="w-2 h-2 rounded-full bg-leaf animate-pulse" />
              Now serving Sheelanagar, Visakhapatnam
            </div>

            <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-ink">
              Healthy.
              <br />
              <span className="text-terracotta">Tasty.</span>{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Trending.</span>
                <span className="absolute inset-x-0 bottom-1 sm:bottom-3 h-3 sm:h-5 bg-turmeric -z-0 -skew-x-6" />
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-xl leading-relaxed">
              From slow-dum <span className="font-bold text-leaf-dark">Ulavacharu Biryani</span> to fusion <span className="font-bold text-terracotta">Indo-Chinese combos</span> — every plate is hygienically crafted, generously portioned & made to feed the vibe.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 bg-ink text-cream px-6 py-3.5 rounded-full font-bold hover:bg-leaf-dark transition group"
              >
                Explore the Menu
                <span className="group-hover:translate-x-1 transition">→</span>
              </a>
              <a
                href="https://wa.me/917794916742"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-turmeric text-ink px-6 py-3.5 rounded-full font-bold hover:bg-turmeric-dark transition"
              >
                💬 Order Now
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Stat n="50+" label="Signature Dishes" />
              <div className="w-px h-10 bg-ink/15" />
              <Stat n="4.6★" label="Avg. Rating" />
              <div className="w-px h-10 bg-ink/15" />
              <Stat n="10k+" label="Happy Plates / mo" />
            </div>
          </div>

          {/* Image stack */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[520px]">
            <div className="absolute top-0 right-4 w-[78%] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl rotate-3 border-4 border-cream">
              <img
                src="https://images.pexels.com/photos/35287418/pexels-photo-35287418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                alt="Hyderabadi biryani"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[60%] aspect-square rounded-[2rem] overflow-hidden shadow-xl -rotate-6 border-4 border-cream">
              <img
                src="https://images.pexels.com/photos/30858402/pexels-photo-30858402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600"
                alt="Paneer tikka masala"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-6 left-2 sm:-left-4 bg-leaf text-cream font-display font-extrabold text-sm sm:text-base px-4 py-2 rounded-2xl rotate-[-8deg] shadow-lg">
              #1 Biryani in Sheelanagar 🔥
            </div>
            <div className="absolute bottom-6 right-2 sm:-right-4 bg-cream border-2 border-ink rounded-2xl px-4 py-3 rotate-[6deg] shadow-lg">
              <div className="text-xs text-ink-soft font-semibold">Today's drop</div>
              <div className="font-display font-extrabold text-ink text-base">Potlam Mutton 🥘</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display font-extrabold text-2xl sm:text-3xl text-ink">{n}</div>
      <div className="text-xs uppercase tracking-wider text-ink-soft font-semibold">{label}</div>
    </div>
  );
}
