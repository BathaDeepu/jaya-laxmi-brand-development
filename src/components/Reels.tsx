const reels = [
  {
    img: "https://images.pexels.com/photos/17086289/pexels-photo-17086289.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=600",
    caption: "Flame on. Wok on. Vibes on. 🔥",
    tag: "Kitchen BTS",
    likes: "12.4k",
  },
  {
    img: "https://images.pexels.com/photos/28674544/pexels-photo-28674544.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=600",
    caption: "Pov: dum just lifted on the Ulavacharu 🤤",
    tag: "Biryani Drop",
    likes: "28.1k",
  },
  {
    img: "https://images.pexels.com/photos/30506288/pexels-photo-30506288.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=600",
    caption: "Schezwan slurp test. Who's passing?",
    tag: "Fusion Lab",
    likes: "9.7k",
  },
  {
    img: "https://images.pexels.com/photos/32558920/pexels-photo-32558920.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=600",
    caption: "Tandoor o'clock. Naan goes brrr.",
    tag: "BTS",
    likes: "7.3k",
  },
  {
    img: "https://images.pexels.com/photos/29173124/pexels-photo-29173124.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=600",
    caption: "Tandoori chicken. Smoke check ✅",
    tag: "Starter Reel",
    likes: "15.8k",
  },
];

export default function Reels() {
  return (
    <section id="reels" className="py-20 sm:py-28 bg-ink text-cream relative overflow-hidden">
      <div className="absolute top-20 -right-20 w-96 h-96 bg-terracotta/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-leaf/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-cream/10 border border-cream/20 text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" /> Live on Reels
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl leading-[1.02]">
              Scroll-stopping. <br />
              <span className="text-turmeric">Mouth-watering.</span>
            </h2>
          </div>
          <p className="max-w-md text-cream/70">
            Kitchen BTS, fusion experiments, chef trials & meme-worthy plates — straight from our feed.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory -mx-4 px-4">
          {reels.map((r, i) => (
            <article
              key={i}
              className="relative shrink-0 w-[72vw] sm:w-[280px] aspect-[9/16] rounded-3xl overflow-hidden snap-start group cursor-pointer"
            >
              <img src={r.img} alt={r.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

              {/* Play button */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="w-16 h-16 rounded-full bg-cream/90 grid place-items-center group-hover:scale-110 transition shadow-2xl">
                  <div className="w-0 h-0 border-l-[16px] border-l-ink border-y-[10px] border-y-transparent ml-1.5" />
                </div>
              </div>

              {/* Top tag */}
              <span className="absolute top-3 left-3 bg-terracotta text-cream text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full">
                {r.tag}
              </span>

              {/* Bottom info */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display font-bold text-cream text-base leading-tight mb-2">
                  {r.caption}
                </p>
                <div className="flex items-center gap-3 text-xs text-cream/80">
                  <span>❤️ {r.likes}</span>
                  <span>· @jayalaxmihealthyfoods</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Meme strip */}
        <div className="mt-12 grid sm:grid-cols-3 gap-4">
          {[
            { t: "POV: Monday hits.", b: "Ulavacharu Biryani hits harder.", c: "bg-turmeric text-ink" },
            { t: "Diet starts tomorrow.", b: "Today, Potlam mutton.", c: "bg-terracotta text-cream" },
            { t: "Hostel food: ❌", b: "Jaya Laxmi: 💚", c: "bg-leaf text-cream" },
          ].map((m, i) => (
            <div key={i} className={`${m.c} rounded-3xl p-6 sm:p-8`}>
              <div className="font-display font-extrabold text-xl leading-tight opacity-80">{m.t}</div>
              <div className="font-display font-black text-2xl sm:text-3xl leading-tight mt-2">{m.b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
