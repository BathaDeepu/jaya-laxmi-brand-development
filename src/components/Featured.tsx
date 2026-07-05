const cards = [
  {
    title: "Potlam Mutton Biryani",
    desc: "Dum-cooked in a banana leaf parcel. Crack it open, breathe in heaven.",
    price: 400,
    badge: "Chef's Pick",
    img: "https://images.pexels.com/photos/29631417/pexels-photo-29631417.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    color: "bg-terracotta",
  },
  {
    title: "Singapore Chilli Prawn + Mexican Rice",
    desc: "Smoky wok prawns over zesty Mexican rice. Fusion done right.",
    price: 430,
    badge: "Fusion Drop",
    img: "https://images.pexels.com/photos/15059057/pexels-photo-15059057.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    color: "bg-leaf",
  },
  {
    title: "Stuffed Kandhari Kebab",
    desc: "Hand-pounded, kandhari-spiced, char-grilled. A starter that headlines.",
    price: 420,
    badge: "Signature",
    img: "https://images.pexels.com/photos/29173124/pexels-photo-29173124.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    color: "bg-turmeric-dark",
  },
  {
    title: "Paneer Kurkure + Konaseema Pulao",
    desc: "Crispy paneer, fragrant Konaseema pulao. Veggie main-character moment.",
    price: 350,
    badge: "Veg Star",
    img: "https://images.pexels.com/photos/30858420/pexels-photo-30858420.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    color: "bg-leaf-dark",
  },
];

export default function Featured() {
  return (
    <section id="featured" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-block bg-turmeric text-ink font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              ⭐ Featured Specials
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-ink leading-none">
              This week's <span className="text-terracotta">heroes.</span>
            </h2>
          </div>
          <p className="max-w-md text-ink-soft">
            Limited-time drops & dishes our regulars keep coming back for. Bookmark these.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => (
            <article
              key={c.title}
              className="group relative bg-cream-50 rounded-3xl overflow-hidden border border-ink/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className={`${c.color} text-cream absolute top-3 left-3 text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full`}>
                  {c.badge}
                </span>
                <div className="absolute bottom-3 right-3 bg-cream/95 backdrop-blur px-3 py-1 rounded-full font-display font-extrabold text-ink">
                  ₹{c.price}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-extrabold text-lg text-ink leading-tight mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
