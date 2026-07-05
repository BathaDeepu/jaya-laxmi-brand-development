const reviews = [
  {
    name: "Sravani K.",
    role: "🎓 Andhra University",
    quote: "Ulavacharu biryani at ₹220?? Genuinely no notes. Hostel days saved.",
    rating: 5,
  },
  {
    name: "Rahul M.",
    role: "💼 IT, Rushikonda",
    quote: "Lunch combos are *clutch*. Portions are huge, masala is real. 10/10.",
    rating: 5,
  },
  {
    name: "Priya & Arun",
    role: "❤️ Visakhapatnam",
    quote: "We came for the Potlam Mutton — left obsessed. The packaging is so clean we kept it.",
    rating: 5,
  },
  {
    name: "Vikram D.",
    role: "🍽️ Foodie",
    quote: "The Singapore Chilli Prawn + Mexican Rice fusion is genuinely creative. Vizag scene needed this.",
    rating: 5,
  },
  {
    name: "Anitha R.",
    role: "👩‍👦 Mom of 2",
    quote: "I trust very few kitchens with my kids' meals. This is one of them. Hygienic & tasty.",
    rating: 5,
  },
  {
    name: "Karthik P.",
    role: "🏋️ Gym bro",
    quote: "Tandoor menu = high protein heaven. Fits my macros, fits my cravings.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-turmeric/15 relative overflow-hidden">
      <div className="absolute inset-0 noise-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-terracotta text-cream font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            ⭐ Real Reviews
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-ink">
            The verdict from the <br />
            <span className="text-terracotta">Sheelanagar streets.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="bg-cream rounded-3xl p-6 border border-ink/10 hover:shadow-xl transition relative"
              style={{ transform: `rotate(${i % 2 === 0 ? "-0.5" : "0.5"}deg)` }}
            >
              <div className="text-turmeric-dark text-lg mb-3">{"★".repeat(r.rating)}</div>
              <p className="text-ink leading-relaxed text-lg font-medium">"{r.quote}"</p>
              <div className="mt-5 pt-5 border-t border-ink/10">
                <div className="font-display font-extrabold text-ink">{r.name}</div>
                <div className="text-xs text-ink-soft">{r.role}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-cream rounded-full pl-5 pr-2 py-2 border border-ink/10">
            <span className="text-sm font-semibold text-ink-soft">Loved on</span>
            <span className="bg-leaf text-cream text-xs font-bold px-3 py-1.5 rounded-full">Zomato 4.4★</span>
            <span className="bg-terracotta text-cream text-xs font-bold px-3 py-1.5 rounded-full">Swiggy 4.5★</span>
            <span className="bg-turmeric text-ink text-xs font-bold px-3 py-1.5 rounded-full">Google 4.6★</span>
          </div>
        </div>
      </div>
    </section>
  );
}
