const favorites = [
  {
    name: "Andhra Chicken",
    persona: "👨‍💻 IT crew favorite",
    why: "Spicy enough to wake you up, no sleeplessness.",
    price: 320,
    img: "https://images.pexels.com/photos/29631426/pexels-photo-29631426.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600",
  },
  {
    name: "Ulavacharu Veg Biryani",
    persona: "🎓 Student go-to",
    why: "₹220 hits the wallet and the soul.",
    price: 220,
    img: "https://images.pexels.com/photos/17497626/pexels-photo-17497626.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600",
  },
  {
    name: "Paneer Butter Masala + Naan",
    persona: "💼 Office lunch winner",
    why: "Comfort food that doesn't make you sleepy.",
    price: 310,
    img: "https://images.pexels.com/photos/30858420/pexels-photo-30858420.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600",
  },
  {
    name: "Dragon Chicken + Palnadu Pulao",
    persona: "🔥 Date night MVP",
    why: "The fusion that wins every group chat poll.",
    price: 380,
    img: "https://images.pexels.com/photos/5339079/pexels-photo-5339079.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600",
  },
];

export default function Favorites() {
  return (
    <section className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-leaf text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            💚 Customer Favorites
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-ink">
            What our regulars <br />
            <span className="text-leaf-dark">never skip.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favorites.map((f) => (
            <article
              key={f.name}
              className="bg-cream rounded-3xl border border-ink/10 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img src={f.img} alt={f.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-cream text-ink text-xs font-bold px-3 py-1 rounded-full">
                  {f.persona}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-extrabold text-lg text-ink leading-tight">
                    {f.name}
                  </h3>
                  <span className="shrink-0 font-display font-extrabold text-leaf-dark">₹{f.price}</span>
                </div>
                <p className="text-sm text-ink-soft italic">"{f.why}"</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
