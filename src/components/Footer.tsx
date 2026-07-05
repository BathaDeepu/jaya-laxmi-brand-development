export default function Footer() {
  return (
    <footer className="bg-leaf-dark text-cream relative overflow-hidden">
      {/* Big brand wordmark */}
      <div className="border-b border-cream/15 py-10 sm:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="font-display font-black text-[14vw] sm:text-[12vw] lg:text-[10rem] leading-[0.85] text-cream/95">
            JAYA LAXMI<span className="text-turmeric">.</span>
          </div>
          <div className="font-display font-bold text-cream/50 text-lg sm:text-2xl mt-2 tracking-widest uppercase">
            Healthy · Tasty · Trending · Vizag
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-cream text-leaf-dark grid place-items-center font-display font-bold">
              JL
            </div>
            <div className="font-display font-extrabold">Jaya Laxmi</div>
          </div>
          <p className="text-sm text-cream/70 leading-relaxed">
            A Vizag healthy-foods brand serving slow-dum biryani, Andhra curries & Indo-Chinese fusion since 2019.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-turmeric font-bold mb-3">Menu</div>
          <ul className="space-y-2 text-sm text-cream/85">
            <li><a href="#featured" className="hover:text-turmeric">Featured Specials</a></li>
            <li><a href="#menu" className="hover:text-turmeric">Biryanis & Pulaos</a></li>
            <li><a href="#menu" className="hover:text-turmeric">Indo-Chinese</a></li>
            <li><a href="#menu" className="hover:text-turmeric">Curries & Mains</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-turmeric font-bold mb-3">Visit</div>
          <ul className="space-y-2 text-sm text-cream/85">
            <li>STBL Line, Sheela Nagar</li>
            <li>Kotta Narava, Visakhapatnam</li>
            <li>Andhra Pradesh 530012</li>
            <li className="pt-1">📞 +91 77949 16742</li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-turmeric font-bold mb-3">Follow the feed</div>
          <div className="flex gap-2">
            {["Instagram", "YouTube", "Zomato", "Swiggy"].map((s) => (
              <a
                key={s}
                href="#"
                className="px-3 py-1.5 bg-cream/10 hover:bg-cream/20 rounded-full text-xs font-semibold"
              >
                {s}
              </a>
            ))}
          </div>
          <p className="text-xs text-cream/55 mt-4">
            #JayaLaxmiHealthyFoods #HealthyButTasty #VizagEats
          </p>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/55">
          <div>© {new Date().getFullYear()} Jaya Laxmi Healthy Foods. All rights reserved.</div>
          <div>Crafted with 💚 in Visakhapatnam</div>
        </div>
      </div>
    </footer>
  );
}
