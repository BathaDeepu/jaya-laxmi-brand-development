import { useEffect, useMemo, useState } from "react";
import { menu as rawMenu, featured, type Dish } from "./data/menu";

// Local generated images (preferred — fast, reliable, on-brand)
const img = (file: string) => `/images/${file}`;

const image = {
  hero: img("hero.jpg"),
  story: img("story.jpg"),
  spices: img("spices.jpg"),
  menuSpread:
    "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=1000",
  biryani: img("biryani.jpg"),
  ulavacharu: img("ulavacharu.jpg"),
  pulao: img("pulao.jpg"),
  potlam: img("potlam.jpg"),
  butter: img("butter-chicken.jpg"),
  tandoori: img("tandoori.jpg"),
  andhra: img("andhra-chicken.jpg"),
  noodles:
    "https://images.pexels.com/photos/35774530/pexels-photo-35774530.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  starters:
    "https://images.pexels.com/photos/5339079/pexels-photo-5339079.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  breads:
    "https://images.pexels.com/photos/28674556/pexels-photo-28674556.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",

  // extra unique food images for special cards, reels, hygiene, etc.
  sBiryani2:
    "https://images.pexels.com/photos/35287418/pexels-photo-35287418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sKebab:
    "https://images.pexels.com/photos/29173114/pexels-photo-29173114.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sGrill:
    "https://images.pexels.com/photos/36879455/pexels-photo-36879455.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sPaneer:
    "https://images.pexels.com/photos/30858420/pexels-photo-30858420.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sManchurian:
    "https://images.pexels.com/photos/35066808/pexels-photo-35066808.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sFriedRice:
    "https://images.pexels.com/photos/6705486/pexels-photo-6705486.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  sThali:
    "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",

  // behind-the-scenes / kitchen
  kitchen1:
    "https://images.pexels.com/photos/5779787/pexels-photo-5779787.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  kitchen2:
    "https://images.pexels.com/photos/4253292/pexels-photo-4253292.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  kitchen3:
    "https://images.pexels.com/photos/17086289/pexels-photo-17086289.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

const navLinks = [
  ["#story", "Story"],
  ["#hygiene", "Hygiene"],
  ["#ingredients", "Ingredients"],
  ["#specials", "Specials"],
  ["#menu", "Menu"],
  ["#videos", "Featured Dishes"],
  ["#reviews", "Reviews"],
  ["#contact", "Contact"],
] as const;

const iconPaths = {
  leaf: (
    <path d="M5 19c7-1 12-7 14-14 5 6 2 15-5 18-4 2-8 0-9-4Zm0 0c4 0 7-2 10-6" />
  ),
  flame: (
    <path d="M13 3c2 4-3 5-1 9 1 3 5 2 5-2 4 4 3 11-3 12-6 1-10-3-9-8 1-5 6-6 8-11Z" />
  ),
  star: (
    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9L12 3Z" />
  ),
  sparkle: (
    <path d="M12 3v6m0 6v6M3 12h6m6 0h6M7 7l2 2m6 6 2 2m0-10-2 2m-6 6-2 2" />
  ),
  basket: (
    <path d="m7 10 3-5m7 5-3-5M4 10h16l-2 10H6L4 10Zm5 4v3m3-3v3m3-3v3" />
  ),
  shield: (
    <path d="M12 3 5 6v5c0 5 3 9 7 10 4-1 7-5 7-10V6l-7-3Zm-3 9 2 2 4-5" />
  ),
  box: (
    <path d="m4 8 8-4 8 4-8 4-8-4Zm0 0v8l8 4 8-4V8m-8 4v8" />
  ),
  drop: (
    <path d="M12 3s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" />
  ),
  wheat: (
    <path d="M12 21V5m0 4C8 8 6 6 5 3c4 0 6 2 7 6Zm0 4c-4-1-6-3-7-6 4 0 6 2 7 6Zm0 0c4-1 6-3 7-6-4 0-6 2-7 6Zm0 4c-4-1-6-3-7-6 4 0 6 2 7 6Zm0 0c4-1 6-3 7-6-4 0-6 2-7 6Z" />
  ),
  fish: (
    <path d="M3 12s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5Zm14 0h.01M5 12l-2 3m2-3-2-3" />
  ),
  phone: (
    <path d="M8 5c1 6 5 10 11 11l-2 4c-8-1-13-6-14-14l5-1Zm0 0 2 4-2 2m8 5-2-2 2-3" />
  ),
  search: (
    <path d="M10.5 18a7.5 7.5 0 1 1 5.3-2.2L21 21l-2 2-5.2-5.2A7.5 7.5 0 0 1 10.5 18Z" />
  ),
  heart: (
    <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11Z" />
  ),
  play: <path d="M8 5v14l11-7L8 5Z" />,
};

type MenuGroup = { title: string; dishes: Dish[] };
type MenuSection = {
  id: string;
  title: string;
  chip: string;
  blurb: string;
  image: string;
  heroImage?: string;
  emoji?: string;
  subtitle?: string;
  groups: MenuGroup[];
};

function category(id: string) {
  return rawMenu.find((item) => item.id === id)?.dishes ?? [];
}

const biryani = category("biryani");
const starters = category("starters");
const southStarters = category("south-starters");
const soups = category("soups");
const indoChinese = category("indo-chinese");
const chinese = category("chinese");
const curries = category("curries");
const mainVeg = category("main-veg");
const mainNonVeg = category("main-nonveg");
const breads = category("breads");

const menuSections: MenuSection[] = [
  {
    id: "featured-menu",
    title: "Featured Specials",
    chip: "⭐ Featured Specials",
    blurb: "Signature plates that turn a quick order into a full food moment.",
    image: image.biryani,
    heroImage: image.biryani,
    emoji: "⭐",
    groups: [{ title: "Most Ordered", dishes: featured }],
  },
  {
    id: "biryani",
    title: "Biryani & Pulao",
    chip: "🍛 Biryani & Pulao",
    blurb: "Dum-cooked biryanis, Andhra pulaos and coastal rice specials.",
    image: image.biryani,
    groups: [{ title: "Biryanis & Pulaos", dishes: biryani }],
  },
  {
    id: "starters",
    title: "Starters",
    chip: "🔥 Starters",
    blurb: "Sizzling tandoor, wok tossed bites and coastal Andhra starters.",
    image: image.starters,
    groups: [
      { title: "Tandoor & Wok", dishes: starters },
      { title: "South Indian Starters", dishes: southStarters },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    chip: "🍲 Soups",
    blurb: "Warm bowls for clean comfort, light spice and strong flavor.",
    image: image.sFriedRice,
    groups: [
      { title: "Veg", dishes: soups.filter((dish) => dish.tag === "veg") },
      { title: "Non Veg", dishes: soups.filter((dish) => dish.tag === "nonveg") },
    ],
  },
  {
    id: "indo-chinese",
    title: "Indo-Chinese Specials",
    chip: "🌶 Indo-Chinese Specials",
    blurb: "Wok heat meets Andhra rice for bold fusion combos.",
    image: image.sManchurian,
    groups: [
      { title: "Veg", dishes: indoChinese.filter((dish) => dish.tag === "veg") },
      { title: "Non Veg", dishes: indoChinese.filter((dish) => dish.tag === "nonveg") },
    ],
  },
  {
    id: "chinese",
    title: "Chinese Rice & Noodles",
    chip: "🍜 Chinese Rice & Noodles",
    blurb: "Fast wok-fired rice and noodles for student and workday cravings.",
    image: image.sFriedRice,
    groups: [
      { title: "Veg", dishes: chinese.filter((dish) => dish.tag === "veg") },
      { title: "Non Veg", dishes: chinese.filter((dish) => dish.tag === "nonveg") },
    ],
  },
  {
    id: "curries",
    title: "Curries",
    chip: "🍲 Curries",
    blurb: "Creamy, spicy, slow-simmered gravies for rice and bread.",
    image: image.butter,
    groups: [
      { title: "Veg", dishes: curries.filter((dish) => dish.tag === "veg") },
      { title: "Non Veg", dishes: curries.filter((dish) => dish.tag === "nonveg") },
    ],
  },
  {
    id: "main-course",
    title: "Main Course",
    chip: "🥘 Main Course",
    blurb: "Full-meal favorites with veg, chicken, mutton, seafood and dal.",
    image: image.andhra,
    groups: [
      { title: "Veg", dishes: mainVeg },
      { title: "Non Veg", dishes: mainNonVeg },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    chip: "🫓 Breads",
    blurb: "Tandoor-fresh breads for dipping, scooping and finishing every curry.",
    image: image.breads,
    groups: [{ title: "Tandoor Breads", dishes: breads }],
  },
];

const specialCards = [
  {
    tag: "Signature Veg",
    title: "Grilled Paneer Steak",
    desc: "Char-grilled paneer served with herbed rice, sautéed vegetables and a creamy house sauce.",
    price: "₹320",
    img: img("grilled-paneer-steak.png"),
  },
  {
    tag: "Coastal Favourite",
    title: "Crispy Fish & Rice",
    desc: "Golden fried fish fillet paired with seasoned rice and a fresh garden salad.",
    price: "₹380",
    img: img("crispy-fish-rice.png"),
  },
  {
    tag: "Chef's Special",
    title: "Char-Grilled Chicken",
    desc: "Juicy spice-marinated chicken, flame grilled and served with crisp salad.",
    price: "₹420",
    img: img("char-grilled-chicken.png"),
  },
  {
    tag: "Best Seller",
    title: "Paneer Tikka Platter",
    desc: "Smoky tandoor paneer with onions, tomato garnish and bold house spices.",
    price: "₹290",
    img: img("paneer-tikka-platter.png"),
  },
  {
    tag: "New Arrival",
    title: "Crispy Egg Bites",
    desc: "Crunchy spiced egg bites with a creamy centre, served over fresh greens.",
    price: "₹260",
    img: img("scotch-eggs.png"),
  },
  {
    tag: "Tandoor Special",
    title: "Paneer Tikka Sticks",
    desc: "Herb-finished paneer sticks, charred in the tandoor for a smoky bite.",
    price: "₹340",
    img: img("paneer-tikka-sticks.png"),
  },
  {
    tag: "Crowd Favourite",
    title: "Crispy Chicken Starter",
    desc: "Crispy chicken pieces tossed with signature spices and served on fresh lettuce.",
    price: "₹350",
    img: img("crispy-chicken-starter.png"),
  },
  {
    tag: "Refreshing",
    title: "Fresh Mojitos",
    desc: "Mint, lemon and fruit coolers served ice cold in three vibrant flavours.",
    price: "₹120",
    img: img("fresh-mojitos.png"),
  },
  {
    tag: "Herb Grilled",
    title: "Green Chicken Kebab",
    desc: "Herb-marinated chicken kebabs grilled with fresh coriander, lime and gentle spice.",
    price: "₹360",
    img: img("green-chicken-kebab.png"),
  },
  {
    tag: "Loaded Plate",
    title: "Healthy Breakfast Combo",
    desc: "A generous platter with grilled proteins, vegetables, rice, breads and house dips.",
    price: "₹450",
    img: img("breakfast-combo.png"),
  },
  {
    tag: "House Favourite",
    title: "Green Kebab Platter",
    desc: "Soft herb-spiced kebabs with onions, lime, cucumber and a colourful salad garnish.",
    price: "₹330",
    img: img("green-kebab-platter.png"),
  },
];

const hygieneSteps = [
  {
    icon: "basket",
    step: "01",
    title: "Sourced Fresh",
    desc: "Daily market runs for veggies, meat & spices - nothing frozen, nothing stale.",
  },
  {
    icon: "sparkle",
    step: "02",
    title: "Sanitised Prep",
    desc: "Gloved hands, sterilised surfaces & separate veg/non-veg stations.",
  },
  {
    icon: "flame",
    step: "03",
    title: "Cooked To Order",
    desc: "No reheating, no pre-made batches. Your biryani is dum-cooked when you order.",
  },
  {
    icon: "shield",
    step: "04",
    title: "Quality Check",
    desc: "Every dish passes a taste, temperature & hygiene checkpoint before plating.",
  },
  {
    icon: "box",
    step: "05",
    title: "Sealed & Delivered",
    desc: "Tamper-proof packaging keeps it hot, fresh and safe till it reaches you.",
  },
] as const;

const ingredientPoints = [
  {
    icon: "leaf",
    color: "bg-leaf",
    title: "Fresh Veggies",
    desc: "Sourced daily from local farms - crisp, never limp.",
  },
  {
    icon: "flame",
    color: "bg-saffron",
    title: "Whole Spices",
    desc: "Turmeric, coriander, garam masala - ground in-house.",
  },
  {
    icon: "drop",
    color: "bg-chilli",
    title: "Measured Oil",
    desc: "We use less oil by design. Flavor comes from spice, not grease.",
  },
  {
    icon: "wheat",
    color: "bg-[#607f31]",
    title: "Aged Basmati",
    desc: "Long-grain basmati aged for that perfect fluffy dum.",
  },
  {
    icon: "fish",
    color: "bg-forest-soft",
    title: "Coastal Catch",
    desc: "Prawns & fish from Vizag's own coast - same-day fresh.",
  },
  {
    icon: "leaf",
    color: "bg-leaf",
    title: "No Artificial Colors",
    desc: "That red? It's Kashmiri chilli. That yellow? Real turmeric.",
  },
] as const;

function Videos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = specialCards[currentIndex];

  const previousItem = () => {
    setCurrentIndex((index) =>
      index === 0 ? specialCards.length - 1 : index - 1
    );
  };

  const nextItem = () => {
    setCurrentIndex((index) =>
      index === specialCards.length - 1 ? 0 : index + 1
    );
  };

  return (
    <section id="videos" className="dot-paper scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1230px] px-5 lg:px-0">
        <div className="text-center">
          <p className="script text-2xl text-chilli">
            customer favourites
          </p>

          <h2 className="mt-2 text-[clamp(2.7rem,5vw,4.35rem)] font-black leading-tight text-ink">
            Swipe through our signature dishes.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-8 text-ink/80">
            Discover our most-loved dishes, prepared with fresh ingredients,
            authentic spices and bold Andhra flavours.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] bg-white soft-shadow">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[350px] overflow-hidden md:min-h-[470px]">
              <img
                src={currentItem.img}
                alt={currentItem.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700"
                onError={(event) => {
                  event.currentTarget.src = image.biryani;
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />

              <span className="absolute left-5 top-5 rounded-full bg-saffron px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-forest">
                {currentItem.tag}
              </span>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-chilli">
                Featured dish {currentIndex + 1} of {specialCards.length}
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight text-ink">
                {currentItem.title}
              </h3>

              <p className="mt-5 text-base font-medium leading-7 text-ink/75">
                {currentItem.desc}
              </p>

              <div className="mt-6 text-3xl font-black text-forest">
                {currentItem.price}
              </div>

              <a
                href="#menu"
                className="mt-7 inline-flex w-fit items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-black text-cream transition hover:-translate-y-1 hover:bg-chilli"
              >
                View Full Menu
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={previousItem}
            aria-label="Previous dish"
            className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl font-black text-forest shadow-lg transition hover:scale-110"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={nextItem}
            aria-label="Next dish"
            className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl font-black text-forest shadow-lg transition hover:scale-110"
          >
            ›
          </button>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {specialCards.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${item.title}`}
              className={`h-3 rounded-full transition-all ${
                currentIndex === index
                  ? "w-9 bg-chilli"
                  : "w-3 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type Review = {
  initials: string;
  name: string;
  badge: string;
  rating: number;
  text: string;
  breakdown: { label: string; value: number }[];
};

const reviews: Review[] = [
  {
    initials: "SG",
    name: "Sekhar Gavalapu",
    badge: "Local Guide · 29 reviews · 16 photos",
    rating: 5,
    text: "\"Had an amazing experience! The veg biryani was full of flavor, perfectly cooked, and beautifully aromatic. The spices were well balanced, and the vegetables were fresh and tasty. For just ₹200, the portion size is excellent — easily enough for two people. Truly great value for money.\"",
    breakdown: [
      { label: "Taste", value: 5 },
      { label: "Quantity", value: 5 },
      { label: "Quality", value: 5 },
      { label: "Value", value: 5 },
      { label: "Overall", value: 5 },
    ],
  },
  {
    initials: "PK",
    name: "Pavan Kumar Janni",
    badge: "2 reviews · 1 photo",
    rating: 5,
    text: "\"Ordered veg food — Mushroom fried rice: 4.5/5, Sambar rice with chicken: 4/5. Service is quick and the staff are well mannered. Rani garu is pretty good at her job. The leftover food was closed with a plate which reduces heat loss and the food is quite warm till the end of the meal.\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 4 },
    ],
  },
  {
    initials: "JC",
    name: "Jhalak Choudhary",
    badge: "1 review · 2 photos",
    rating: 5,
    text: "\"I visited this restaurant suddenly and what I found was totally a surprise. This is the restaurant which prepares food at the same time and food quality is always fresh and taste is like your own home. I came across some very polite staff.\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
  {
    initials: "GD",
    name: "Gayathri Duddi",
    badge: "Local Guide · 59 reviews · 146 photos",
    rating: 5,
    text: "\"I had been searching for the best restaurant in this area for a long time, and finally I found it! ❤️🔥\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
  {
    initials: "SR",
    name: "Sreenivasula Reddy",
    badge: "Local Guide · 73 reviews · 94 photos",
    rating: 5,
    text: "\"Probably I had the best pulav here that's truly made to the tradition. The aromatic and succulent preparation of basmati rice enriched with green paste and mixed with ghee stands out in its organic and aromatic taste. Their promise of taste and health proved in no time.\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 4 },
    ],
  },
  {
    initials: "SK",
    name: "Suresh Kumar",
    badge: "3 reviews · 2 photos",
    rating: 5,
    text: "\"Jaya Laxmi Healthy Food is truly excellent. The food is very fresh, hygienic, and prepared with good quality ingredients. Taste is authentic and home-like, not oily or heavy. Perfect choice for people who care about health and nutrition. Packing is neat and service is also very good. Highly recommended 👍\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
  {
    initials: "HO",
    name: "Harish Ochbina",
    badge: "Local Guide · 24 reviews",
    rating: 5,
    text: "\"Food was very delicious and just amazing. We felt very fresh after having the Fish and other dishes. Staff Madhu served us with utmost patience and she explained us what to eat. Thanks Madhu!! Will Visit for Sure!!\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
  {
    initials: "BT",
    name: "Bantu Trinadhrao",
    badge: "2 reviews",
    rating: 5,
    text: "\"Very very tasty food and service is very nice. Must try Tala Gosh! TQ u.\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
  {
    initials: "VT",
    name: "Vempadapu Tavlinaidu",
    badge: "4 reviews",
    rating: 5,
    text: "\"Food is very tasty and service is very good. Tq u Maa.\"",
    breakdown: [
      { label: "Food", value: 5 },
      { label: "Service", value: 5 },
      { label: "Atmosphere", value: 5 },
    ],
  },
];

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-forest text-ink">
      <Nav />
      <main>
        <Hero />
        <Story />
        <Hygiene />
        <Ingredients />
        <Specials />
        <MenuShowcase />
        <Videos />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-paper/95 py-3 shadow-sm backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1230px] items-center justify-between px-5 lg:px-0">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Jaya Laxmi Healthy Foods home">
          <span
            className={`grid h-10 w-10 place-items-center rounded-xl text-lg font-black transition-colors ${
              scrolled ? "bg-forest text-saffron" : "bg-saffron text-forest"
            }`}
          >
            JL
          </span>
          <span className="leading-none">
            <span className={`block text-base font-extrabold tracking-tight ${scrolled ? "text-ink" : "text-cream"}`}>
              Jaya Laxmi
            </span>
            <span className="block text-[10px] font-black uppercase tracking-[0.32em] text-chilli">
              Healthy Foods
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={`text-sm font-bold transition-colors hover:text-saffron ${
                scrolled ? "text-forest" : "text-cream/85"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#/login"
            className={`hidden items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-extrabold transition-all sm:inline-flex ${
              scrolled ? "border-forest/30 text-forest hover:bg-forest hover:text-cream" : "border-cream/40 text-cream hover:bg-cream hover:text-forest"
            }`}
          >
            Login
          </a>
          <a
            href="https://wa.me/917794916742?text=Hi%20Jaya%20Laxmi!%20I%27d%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold transition-all sm:inline-flex ${
              scrolled ? "bg-forest text-cream hover:bg-saffron hover:text-forest" : "bg-saffron text-forest hover:bg-cream"
            }`}
          >
            <Icon name="phone" className="h-4 w-4" />
            Order Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
              scrolled ? "bg-forest text-cream" : "bg-cream text-forest"
            }`}
            aria-label="Toggle menu"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-5 mt-4 rounded-3xl bg-paper p-3 shadow-2xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-2xl bg-cream px-4 py-3 text-sm font-bold text-forest"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="https://wa.me/917794916742"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-saffron px-4 py-3 text-sm font-black text-forest"
          >
            <Icon name="phone" className="h-4 w-4" />
            Order Now
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden text-cream">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${image.hero})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,25,13,0.97)_0%,rgba(7,25,13,0.9)_43%,rgba(7,25,13,0.68)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_26%,rgba(247,169,11,0.16),transparent_25rem)]" />

      <div className="relative mx-auto w-full max-w-[1230px] px-5 pt-24 lg:px-0">
        <div className="max-w-[720px] reveal-up">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-saffron/65 bg-saffron/15 px-4 py-2 text-xs font-black uppercase tracking-wider text-saffron">
            <span className="h-2 w-2 rounded-full bg-saffron pulse-soft" />
            Now serving in Visakhapatnam
          </div>
          <h1 className="text-[clamp(4.1rem,8vw,7.25rem)] font-black leading-[0.92] tracking-[-0.075em]">
            <span className="block text-cream">Healthy</span>
            <span className="block text-saffron">But Tasty.</span>
            <span className="block text-cream/95">No compromises.</span>
          </h1>
          <p className="mt-7 max-w-[650px] text-xl font-medium leading-9 text-cream/85">
            Bold biryanis, sizzling starters & desi-Chinese fusion - cooked clean with real spices, less oil, and full-on flavor. This isn't just a meal, it's a lifestyle.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-saffron px-8 py-4 text-center text-base font-black text-forest gold-shadow transition hover:-translate-y-0.5 hover:bg-saffron-2"
            >
              Explore the Menu
            </a>
            <a
              href="#specials"
              className="rounded-full border border-cream/35 bg-cream/10 px-8 py-4 text-center text-base font-black text-cream backdrop-blur transition hover:border-saffron hover:text-saffron"
            >
              ⭐ Featured Specials
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-9 gap-y-4 text-sm font-extrabold text-cream/85">
            <MiniProof icon="leaf" color="text-leaf" label="Real ingredients" />
            <MiniProof icon="flame" color="text-chilli" label="Less oil, more flavor" />
            <MiniProof icon="star" color="text-saffron" label="50+ dishes" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs font-black uppercase tracking-[0.22em] text-cream/65 sm:block">
        Scroll ↓
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="dot-paper scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1230px] items-center gap-14 px-5 lg:grid-cols-[1fr_1fr] lg:px-0">
        <div className="relative mx-auto w-full max-w-[610px]">
          <div className="absolute -left-5 -top-5 z-10 grid h-20 w-20 place-items-center rounded-full bg-chilli text-cream soft-shadow float-slow">
            <Icon name="sparkle" className="h-9 w-9" />
          </div>
          <div className="overflow-hidden rounded-[1.7rem] soft-shadow">
            <img src={image.story} alt="Warm kitchen view" className="h-[440px] w-full object-cover" />
          </div>
          <div className="absolute -bottom-4 right-8 rotate-2 rounded-2xl bg-saffron px-8 py-4 text-forest soft-shadow">
            <div className="script text-3xl leading-6">Since day one</div>
            <div className="text-xs font-black uppercase tracking-wider">Cooked with love</div>
          </div>
        </div>

        <div>
          <p className="script mb-4 text-2xl font-bold text-chilli">our story</p>
          <h2 className="max-w-[650px] text-[clamp(2.7rem,5vw,4.25rem)] font-black leading-[1.08] text-ink">
            We flipped the script on "healthy food."
          </h2>
          <div className="mt-7 space-y-5 text-[1.08rem] font-medium leading-8 text-ink/90">
            <p>
              Jaya Laxmi Healthy Foods was born from a simple frustration - why does "healthy" always mean bland? We're a Visakhapatnam kitchen rewriting that rule, one dum-cooked biryani at a time.
            </p>
            <p>
              We use real spices, source fresh daily, and cook with way less oil - without sacrificing a single gram of flavor. From Andhra classics to Indo-Chinese fusion, every plate is built to prove you can eat clean and still lick your fingers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              ["50+", "Signature Dishes"],
              ["100%", "Fresh Daily"],
              ["0", "Compromise"],
            ].map(([number, label]) => (
              <div key={label} className="rounded-2xl bg-white px-3 py-5 text-center soft-shadow">
                <div className="text-3xl font-black text-chilli">{number}</div>
                <div className="mt-1 text-xs font-black uppercase tracking-wide text-forest">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 text-forest">
            <Icon name="heart" className="h-6 w-6 fill-chilli stroke-chilli text-chilli" />
            <span className="script text-2xl text-forest">Family-run, flavor-obsessed, Visakhapatnam-proud.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hygiene() {
  return (
    <section id="hygiene" className="dark-gradient scroll-mt-20 py-24 text-cream lg:py-32">
      <div className="mx-auto max-w-[1230px] px-5 text-center lg:px-0">
        <p className="script mb-4 text-2xl text-saffron">behind the scenes</p>
        <h2 className="mx-auto max-w-[900px] text-[clamp(2.7rem,5vw,4.7rem)] font-black leading-[1.1]">
          From kitchen to your hands <br className="hidden sm:block" />- zero compromises.
        </h2>
        <p className="mx-auto mt-7 max-w-[760px] text-xl font-medium leading-8 text-cream/90">
          We treat your food like it's going on our own plate. A 5-step process that keeps things clean, fresh and full of flavour - every single time. Behind the scenes, it's all real, and we love showing it off.
        </p>

        <div className="mt-16 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-5">
          {hygieneSteps.map((step) => (
            <div key={step.step} className="relative rounded-3xl border border-cream/15 bg-cream/10 p-6 transition hover:-translate-y-1 hover:border-saffron/60">
              <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-saffron text-forest">
                <Icon name={step.icon} className="h-6 w-6" />
              </div>
              <div className="text-xl font-black text-saffron">{step.step}</div>
              <h3 className="mt-2 text-2xl font-black leading-tight text-cream">{step.title}</h3>
              <p className="mt-4 text-base font-medium leading-7 text-cream/80">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 inline-flex items-center gap-4 text-2xl font-black text-saffron">
          <Icon name="shield" className="h-8 w-8" />
          <span>Clean kitchen. Clean conscience. Clean plates.</span>
        </div>
      </div>
    </section>
  );
}

function Ingredients() {
  return (
    <section id="ingredients" className="dot-paper scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1230px] px-5 lg:px-0">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="script mb-4 text-2xl text-chilli">what goes in</p>
            <h2 className="text-[clamp(2.8rem,5vw,4.4rem)] font-black leading-[1.12] text-ink">
              Ingredients you can actually pronounce.
            </h2>
            <p className="mt-7 max-w-[620px] text-xl font-medium leading-8 text-ink/85">
              No mystery powders. No neon colors. Just real food, real spices, and real care. Every ingredient is chosen for flavor and your wellbeing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-3xl soft-shadow">
              <img src={image.spices} alt="Whole spices on a wooden table" className="h-[320px] w-full object-cover" />
            </div>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-3xl soft-shadow">
                <img src={image.kitchen2} alt="Chef organising fresh ingredients" className="h-[152px] w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-3xl soft-shadow">
                <img src={image.sBiryani2} alt="Freshly cooked rice with herbs" className="h-[152px] w-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ingredientPoints.map((point) => (
            <div key={point.title} className="flex items-start gap-5 rounded-3xl bg-white p-6 soft-shadow">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white ${point.color}`}>
                <Icon name={point.icon} className="h-6 w-6" />
              </span>
              <span>
                <h3 className="text-xl font-black tracking-[-0.04em] text-ink">{point.title}</h3>
                <p className="mt-2 text-base font-medium leading-7 text-ink/75">{point.desc}</p>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Specials() {
  return (
    <section id="specials" className="scroll-mt-20 bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[990px] px-5 text-center lg:px-0">
        <p className="script text-2xl text-chilli">limited-time heat</p>
        <h2 className="mt-2 flex items-center justify-center gap-4 text-[clamp(2.8rem,5vw,4.35rem)] font-black leading-none text-ink">
          <span className="text-saffron drop-shadow-sm">★</span> Featured Specials
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-lg font-medium leading-7 text-ink/80">
          Our most-loved dishes - each one tagged with its superpower. All prepped healthy, served bold.
        </p>

        <div className="mt-10 grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
          {specialCards.map((card) => (
            <SpecialCard key={card.title} {...card} />
          ))}
          <div className="grid place-items-center overflow-hidden rounded-3xl border border-ink/10 bg-forest p-8 text-center text-cream soft-shadow">
            <div>
              <div className="text-5xl">🍽</div>
              <h3 className="mt-4 text-2xl font-black">Hungry already?</h3>
              <p className="mt-3 text-sm font-medium leading-6 text-cream/80">
                That's just the highlight reel. 70+ dishes waiting in the full menu.
              </p>
              <a href="#menu" className="mt-6 inline-flex rounded-full bg-saffron px-6 py-3 text-sm font-black text-forest transition hover:bg-saffron-2">
                See Full Menu →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuShowcase() {
  const [active, setActive] = useState(menuSections[0].id);
  const [query, setQuery] = useState("");
  const current = menuSections.find((section) => section.id === active) ?? menuSections[0];
  const lowerQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!lowerQuery) return current.groups;
    return current.groups
      .map((group) => ({
        ...group,
        dishes: group.dishes.filter((dish) => dish.name.toLowerCase().includes(lowerQuery)),
      }))
      .filter((group) => group.dishes.length > 0);
  }, [current, lowerQuery]);

  const allDishes = current.groups.flatMap((group) => group.dishes);
  // Pick 4 dishes with distinct images so the preview tiles never repeat
  const seen = new Set<string>();
  const preview: typeof allDishes = [];
  for (const dish of allDishes) {
    const key = dish.image ?? dish.name;
    if (seen.has(key)) continue;
    seen.add(key);
    preview.push(dish);
    if (preview.length === 4) break;
  }

  return (
    <section id="menu" className="dark-gradient scroll-mt-20 py-24 text-cream lg:py-32">
      <div className="mx-auto max-w-[1230px] px-5 lg:px-0">
        <div className="text-center">
          <p className="script text-2xl text-saffron">the full spread</p>
          <h2 className="mt-1 text-[clamp(2.7rem,5vw,4.35rem)] font-black leading-none text-cream">Menu Showcase</h2>
          <p className="mx-auto mt-5 max-w-[610px] text-base font-semibold leading-7 text-cream/85">
            From dum biryanis to coastal Andhra fries - 9 categories, 70+ dishes. All cooked to order.
          </p>

          <label className="mx-auto mt-8 flex max-w-[390px] items-center gap-3 rounded-full border border-cream/20 bg-cream/10 px-5 py-3 text-left">
            <Icon name="search" className="h-4 w-4 text-cream/70" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search dishes... (try 'biryani', 'paneer')"
              className="w-full bg-transparent text-sm font-semibold text-cream placeholder:text-cream/70 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {menuSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                setActive(section.id);
                setQuery("");
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-black transition ${
                active === section.id ? "bg-saffron text-forest" : "bg-cream/10 text-cream hover:bg-cream/20"
              }`}
            >
              {section.chip}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-[0.95fr_1fr]">
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-cream/10 bg-cream/5">
              <img
                src={current.heroImage ?? current.image}
                alt={current.title}
                className="h-[300px] w-full object-cover"
                onError={(event) => {
                  (event.currentTarget as HTMLImageElement).src = image.biryani;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <div className="text-4xl">{current.emoji}</div>
                <h3 className="mt-2 text-3xl font-black text-cream">{current.title}</h3>
                <p className="mt-2 max-w-[420px] text-sm font-semibold leading-6 text-cream/85">{current.blurb ?? current.subtitle}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {preview.map((dish, index) => (
                <div
                  key={`${dish.name}-${index}`}
                  className="overflow-hidden rounded-2xl border border-cream/15 bg-cream/5"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-110"
                      onError={(event) => {
                        (event.currentTarget as HTMLImageElement).src = image.biryani;
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <div className="line-clamp-2 text-xs font-black leading-4 text-cream">{dish.name}</div>
                    <div className="mt-1 text-base font-black text-saffron">₹{dish.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cream/15 bg-cream/10 p-5 lg:p-7">
            {filteredGroups.length === 0 ? (
              <div className="grid min-h-[260px] place-items-center text-center">
                <div>
                  <div className="text-4xl">🔎</div>
                  <h3 className="mt-3 text-2xl font-black text-cream">No dishes found</h3>
                  <p className="mt-2 text-sm text-cream/70">Try another craving or switch categories.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-7">
                {filteredGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-3 flex items-center gap-2 text-xl font-black text-saffron">
                      <Icon name={group.title.toLowerCase() === "veg" ? "leaf" : "flame"} className="h-5 w-5" />
                      {group.title}
                    </h3>
                    <div className="divide-y divide-cream/15">
                      {group.dishes.map((dish) => (
                        <MenuDishRow key={`${group.title}-${dish.name}`} dish={dish} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-[1230px] px-5 text-center lg:px-0">
        <p className="script text-2xl text-chilli">street-approved</p>
        <h2 className="mt-2 text-[clamp(2.7rem,5vw,4.35rem)] font-black leading-tight text-ink">
          Trusted by hungry students, workers and families.
        </h2>
        <div className="mt-12 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="rounded-3xl bg-white p-6 soft-shadow">
              <header className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-sm font-black uppercase text-saffron">
                  {review.initials}
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-black text-forest">{review.name}</div>
                  <div className="text-[11px] font-bold text-ink/55">{review.badge}</div>
                </div>
              </header>
              <div className="mt-3 flex items-center gap-2 text-sm font-black text-saffron">
                {"★".repeat(review.rating)}
                <span className="text-forest">{review.rating}/5</span>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-ink/85">{review.text}</p>
              <div className="mt-5 space-y-2 border-t border-forest/10 pt-4">
                {review.breakdown.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider">
                    <span className="text-ink/60">{row.label}</span>
                    <span className="text-saffron">{"★".repeat(row.value)}<span className="text-forest">{"☆".repeat(Math.max(0, 5 - row.value))}</span></span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="dark-gradient scroll-mt-20 py-24 text-cream lg:py-32">
      <div className="mx-auto grid max-w-[1230px] gap-10 px-5 lg:grid-cols-[0.95fr_1fr] lg:px-0">
        <div>
          <p className="script text-2xl text-saffron">order now</p>
          <h2 className="mt-2 text-[clamp(2.9rem,5vw,4.7rem)] font-black leading-tight">
            Pull up, call in, or WhatsApp your cravings.
          </h2>
          <p className="mt-6 max-w-[620px] text-lg font-medium leading-8 text-cream/80">
            Jaya Laxmi Healthy Foods, STBL Line, Sheela Nagar, Kotta Narava, Visakhapatnam, Andhra Pradesh 530012.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <ContactCard title="Phone" lines={["7794916742", "7386957978", "89977612388", "085018 42134"]} />
            <ContactCard title="Best for" lines={["Dine-in", "Takeaway", "WhatsApp Orders", "Family meals"]} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://wa.me/917794916742?text=Hi%20Jaya%20Laxmi!%20I%27d%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-4 text-base font-black text-forest gold-shadow transition hover:bg-saffron-2"
            >
              <Icon name="phone" className="h-5 w-5" />
              WhatsApp Order
            </a>
            <a
              href="https://maps.app.goo.gl/v8JKUkVZhFYLRNew9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-7 py-4 text-base font-black text-cream transition hover:border-saffron hover:text-saffron"
            >
              Open in Maps →
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-cream/15 bg-cream/10 min-h-[430px]">
          <iframe
            title="Jaya Laxmi Healthy Foods map"
            src="https://www.google.com/maps?q=STBL+Line+Sheela+Nagar+Visakhapatnam+530012&output=embed"
            className="h-full min-h-[430px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="dark-gradient text-cream">
      <div className="mx-auto max-w-[1230px] px-5 py-16 lg:px-0">
        <div className="grid gap-12 text-left lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-saffron text-xl font-black text-forest">JL</span>
              <span className="leading-tight">
                <span className="block text-lg font-black tracking-tight text-cream">Jaya Laxmi</span>
                <span className="block text-[11px] font-black uppercase tracking-[0.32em] text-saffron">Healthy Foods</span>
              </span>
            </div>
            <p className="mt-5 max-w-[360px] text-sm font-medium leading-7 text-cream/80">
              A Visakhapatnam kitchen rewriting healthy food — slow-dum biryanis, Andhra curries and Indo-Chinese fusion cooked clean with real spices and less oil.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {["Zomato 4.4★", "Swiggy 4.5★", "Google 4.6★"].map((tag) => (
                <span key={tag} className="rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-cream">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-saffron">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm font-bold text-cream/85">
              {[
                ["#story", "Our Story"],
                ["#hygiene", "Kitchen Hygiene"],
                ["#ingredients", "Ingredients"],
                ["#specials", "Featured Specials"],
                ["#menu", "Full Menu"],
                ["#videos", "Videos & Reels"],
                ["#reviews", "Customer Reviews"],
              ].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="transition hover:text-saffron">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-saffron">Visit</h3>
            <address className="mt-5 not-italic text-sm font-bold leading-7 text-cream/85">
              Jaya Laxmi Healthy Foods<br />
              STBL Line, Sheela Nagar<br />
              Kotta Narava, Visakhapatnam<br />
              Andhra Pradesh 530012
            </address>
            <div className="mt-5 space-y-2 text-sm font-bold text-cream/85">
              <div>📞 <a href="tel:+917794916742" className="hover:text-saffron">+91 77949 16742</a></div>
              <div>📞 <a href="tel:+917386957978" className="hover:text-saffron">+91 73869 57978</a></div>
              <div>☎️ <a href="tel:08501842134" className="hover:text-saffron">085018 42134</a></div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-saffron">Order & Connect</h3>
            <a
              href="https://wa.me/917794916742?text=Hi%20Jaya%20Laxmi!%20I%27d%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-black text-forest gold-shadow transition hover:bg-saffron-2"
            >
              <Icon name="phone" className="h-4 w-4" />
              WhatsApp Order
            </a>
            <a
              href="https://maps.app.goo.gl/v8JKUkVZhFYLRNew9"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-sm font-black text-cream transition hover:border-saffron hover:text-saffron"
            >
              🗺️ Open in Maps
            </a>
            <div className="mt-6">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-cream/70">Hours</div>
              <div className="mt-2 text-sm font-bold text-cream/85">
                Mon – Sun · 11:00 AM – 11:00 PM
              </div>
            </div>
            <div className="mt-6">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-cream/70">Follow the feed</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Instagram", "YouTube", "Zomato", "Swiggy"].map((tag) => (
                  <a key={tag} href="#" className="rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-xs font-bold text-cream transition hover:border-saffron hover:text-saffron">
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/12 pt-6 text-center text-xs font-bold text-cream/60 sm:flex-row sm:text-left">
          <div>© {new Date().getFullYear()} Jaya Laxmi Healthy Foods. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span>Healthy · Tasty · Trending · Vizag</span>
            <span className="text-saffron">#HealthyButTasty</span>
          </div>
          <div>Crafted with 💚 in Visakhapatnam</div>
        </div>
      </div>
    </footer>
  );
}

function SpecialCard({ tag, title, desc, price, img }: (typeof specialCards)[number]) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-ink/10 bg-white soft-shadow transition hover:-translate-y-1 hover:shadow-2xl">
      {/* Image section — fully visible, no text overlay */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          onError={(event) => {
            (event.currentTarget as HTMLImageElement).src = "/images/biryani.jpg";
          }}
        />
        {/* Tags on top of image only */}
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-saffron px-3 py-1 text-[10px] font-black uppercase tracking-wide text-forest shadow-sm">
            {tag}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <span className="rounded-full bg-leaf px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white shadow-sm">
            ✓ Healthy Prep
          </span>
        </div>
      </div>
      {/* Text section — separate box below image */}
      <div className="p-5">
        <h3 className="text-lg font-black leading-tight tracking-[-0.04em] text-ink">{title}</h3>
        <p className="mt-2 text-sm font-medium leading-5 text-ink/70">{desc}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-black text-chilli">{price}</span>
          <span className="text-xs font-bold text-ink/50">while it lasts</span>
        </div>
      </div>
    </article>
  );
}

function MenuDishRow({ dish }: { dish: Dish }) {
  const isVeg = dish.tag === "veg";
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {dish.image && (
          <img
            src={dish.image}
            alt={dish.name}
            className="h-12 w-12 shrink-0 rounded-xl object-cover"
            loading="lazy"
            onError={(event) => {
              (event.currentTarget as HTMLImageElement).src = "/images/biryani.jpg";
            }}
          />
        )}
        <span className={`mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-sm border ${isVeg ? "border-leaf" : "border-chilli"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${isVeg ? "bg-leaf" : "bg-chilli"}`} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="line-clamp-1 text-sm font-black text-cream">{dish.name}</div>
          {(dish.signature || dish.hot) && (
            <div className="mt-1 flex gap-2 text-[9px] font-black uppercase tracking-wider">
              {dish.signature && <span className="text-saffron">Signature</span>}
              {dish.hot && <span className="text-chilli">Fiery</span>}
            </div>
          )}
        </div>
      </div>
      <div className="shrink-0 text-base font-black text-saffron">₹{dish.price}</div>
    </div>
  );
}

function ContactCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="rounded-3xl border border-cream/15 bg-cream/10 p-6">
      <div className="text-xs font-black uppercase tracking-[0.22em] text-saffron">{title}</div>
      <div className="mt-4 space-y-1 text-base font-bold leading-7 text-cream/85">
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
}

function MiniProof({ icon, color, label }: { icon: keyof typeof iconPaths; color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Icon name={icon} className={`h-5 w-5 ${color}`} />
      {label}
    </span>
  );
}

function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof iconPaths; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}
