export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-ink text-cream relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-leaf/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-turmeric/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="inline-block bg-turmeric text-ink font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              📍 Visit / Order
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl leading-[1.02] mb-6">
              Pull up. <br />
              Or pull out your <span className="text-turmeric">phone.</span>
            </h2>
            <p className="text-cream/75 text-lg max-w-xl mb-8">
              Walk in for the full Jaya Laxmi vibe — or WhatsApp us & we'll get the dum going.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <InfoCard
                icon="📍"
                title="Address"
                lines={[
                  "STBL Line, Sheela Nagar,",
                  "Kotta Narava, Visakhapatnam",
                  "Andhra Pradesh 530012",
                ]}
              />
              <InfoCard
                icon="🕐"
                title="Hours"
                lines={["Mon–Sun", "11:00 AM – 11:00 PM", "Lunch + Dinner"]}
              />
              <InfoCard
                icon="📞"
                title="Call us"
                lines={["+91 77949 16742", "+91 73869 57978", "+91 89977 61238"]}
              />
              <InfoCard
                icon="☎️"
                title="Landline"
                lines={["085018 42134", "Reservations welcome"]}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/917794916742?text=Hi%20Jaya%20Laxmi!%20I%27d%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-leaf text-cream font-bold px-6 py-3.5 rounded-full hover:bg-leaf-dark transition shadow-lg shadow-leaf/30"
              >
                💬 WhatsApp Order
              </a>
              <a
                href="tel:+917794916742"
                className="inline-flex items-center gap-2 bg-cream text-ink font-bold px-6 py-3.5 rounded-full hover:bg-turmeric transition"
              >
                📞 Call to Order
              </a>
              <a
                href="https://maps.app.goo.gl/v8JKUkVZhFYLRNew9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-terracotta text-cream font-bold px-6 py-3.5 rounded-full hover:bg-terracotta-dark transition"
              >
                🗺️ Open in Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-2 border-cream/20 h-full min-h-[400px] bg-cream/5">
              <iframe
                title="Jaya Laxmi Healthy Foods Location"
                src="https://www.google.com/maps?q=STBL+Line+Sheela+Nagar+Visakhapatnam+530012&output=embed"
                className="w-full h-full min-h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  lines,
}: {
  icon: string;
  title: string;
  lines: string[];
}) {
  return (
    <div className="bg-cream/10 backdrop-blur border border-cream/15 rounded-2xl p-5 hover:bg-cream/15 transition">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-xs uppercase tracking-widest text-turmeric font-bold mb-2">{title}</div>
      <div className="text-cream/85 text-sm leading-relaxed space-y-0.5">
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
}
