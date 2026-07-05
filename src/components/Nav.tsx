import { useEffect, useState } from "react";

const links = [
  { href: "#featured", label: "Featured" },
  { href: "#story", label: "Story" },
  { href: "#hygiene", label: "Hygiene" },
  { href: "#ingredients", label: "Sourcing" },
  { href: "#reels", label: "Reels" },
  { href: "#menu", label: "Menu" },
  { href: "#testimonials", label: "Love" },
  { href: "#contact", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-ink/10 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-leaf grid place-items-center -rotate-6 group-hover:rotate-3 transition-transform">
            <span className="text-cream font-display font-bold text-lg">JL</span>
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-ink text-base sm:text-lg">
              Jaya Laxmi
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-widest text-terracotta font-bold">
              Healthy Foods
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm font-medium text-ink-soft hover:text-leaf-dark hover:bg-turmeric/20 rounded-full transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/917794916742?text=Hi%20Jaya%20Laxmi!%20I%27d%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-leaf text-cream px-4 py-2 rounded-full font-semibold text-sm hover:bg-leaf-dark transition shadow-lg shadow-leaf/20"
          >
            <span>💬</span> Order on WhatsApp
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-full bg-ink text-cream"
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-cream border-t border-ink/10 mt-2">
          <div className="px-4 py-4 grid grid-cols-2 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl font-semibold text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/917794916742"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 px-4 py-3 bg-leaf text-cream rounded-xl font-bold text-center"
            >
              💬 Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
