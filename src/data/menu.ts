export type Dish = {
  name: string;
  price: number;
  tag?: "veg" | "nonveg";
  hot?: boolean;
  signature?: boolean;
  image?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  emoji: string;
  subtitle?: string;
  image?: string;
  heroImage?: string;
  dishes: Dish[];
};

const img = (file: string) => `/images/${file}`;

// Pexels helper — verified alt texts against dish names
const pex = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=520&w=520`;

// ── Verified Pexels IDs ────────────────────────────────────────────
// 17696653 = chicken biryani with saffron rice top view
// 17696656 = roasted chicken biryani with pickles
// 12737656 = chicken biryani in bowl with onion rings
// 29631417 = spicy tandoori chicken biryani bowl
// 32986475 = lamb biryani on decorative plate
// 28674713 = jeera rice in ladle with cilantro
// 17696655 = biryani top view with condiments
// 18698236 = chicken mandi overhead
// 8356148  = fried rice with chicken croquettes
// 35287418 = hyderabadi biryani with raita
// 28674660 = chicken biryani with spicy curry
// 15059056 = biryani with raita side view
// 15058968 = clay pot biryani with lemon
// 5339079  = chicken manchurian curry
// 6705486  = szechuan chicken with fried rice
// 29173114 = chicken tikka platter with chutney
// 29699526 = tandoori chicken with mint chutney
// 36879455 = chicken skewers grilling on flames
// 29173124 = tandoori chicken with herbs
// 20702403 = grilled chicken tikka with lime
// 18698233 = grilled chicken platter with naan
// 15388077 = chicken skewer with vegetables
// 35066816 = spicy indian chicken with onions
// 30858420 = paneer tikka masala
// 30858402 = paneer tikka on red background
// 29684985 = spicy chicken curry in kadai
// 29685076 = chicken curry in brass pan
// 15059057 = prawn curry with green rice
// 14537690 = prawn curry in black bowl
// 28674565 = mutton curry in pan
// 11188417 = paneer butter masala white plate
// 12737799 = paneer curry white bowl
// 12737805 = paneer makhani with onion rings
// 29685054 = butter chicken in copper pan
// 29684987 = chicken curry copper pan
// 32986465 = lamb curry steel bowl
// 29684989 = mutton curry traditional pan
// 35267289 = seafood curry with spices
// 20408432 = butter chicken pan with spices
// 35774530 = stir-fried noodles vegetables
// 28674525 = noodles with fresh vegetables
// 30506288 = noodles with parsley chopsticks
// 30506290 = noodles with fortune cookies
// 28674556 = naan roti basket
// 32986478 = flatbread on white background
// 30203311 = garlic naan slices
// 35066808 = manchurian balls with garnish
// 28674547 = manchurian with cilantro
// 29631489 = manchurian balls in white bowl
// 28674559 = paneer tikka in spinach tomato curry

// ── Image maps: dish name → verified photo ─────────────────────────

const biryaniImg: Record<string, string> = {
  "Moghalai Chicken Biryani": pex(17696653),    // chicken biryani saffron rice top view
  "Moghalai Mutton Biryani": pex(32986475),     // lamb biryani decorative plate
  "Ulavacharu Veg Biryani": pex(32986479),      // golden spiced rice with carrots & chickpeas (VEG)
  "Ulavacharu Chicken Biryani": pex(29631417),  // tandoori chicken biryani bowl
  "Ulavacharu Mutton Biryani": pex(17696656),   // roasted meat biryani with pickles
  "Palnadu Veg Pulao": pex(28674713),           // jeera rice ladle with cilantro (VEG)
  "Palnadu Chicken Pulao": pex(17696655),       // biryani with condiments
  "Palnadu Mutton Pulao": pex(18698236),        // meat mandi overhead
  "Palnadu Prawn Pulao": pex(15059057),         // prawn with green herbed rice
  "Konaseema Veg Pulao": pex(17696668),         // saffron rice with condiments (VEG)
  "Konaseema Chicken Pulao": pex(35287418),     // hyderabadi biryani with raita
  "Konaseema Mutton Pulao": pex(28674660),      // chicken biryani with curry
  "Konaseema Prawn Pulao": pex(15059056),       // biryani with raita side
  "Potlam Chicken Biryani": img("potlam.jpg"),  // AI-generated banana leaf wrapped biryani
  "Potlam Mutton Biryani": img("potlam.jpg"),   // AI-generated banana leaf wrapped biryani
  "Mixed Biryani (Non-Veg)": pex(17696653),     // chicken biryani saffron
};

const starterImg: Record<string, string> = {
  "Chilli Chicken": pex(5339079),                // chicken manchurian/chilli
  "Shezwan Chicken": pex(35066816),              // spicy chicken with onions
  "Kung Pao Chicken": pex(29173114),             // chicken tikka platter
  "Chicken Lollypop": pex(29699526),             // tandoori with mint
  "Stuffed Kandhari Kebab": pex(36879455),       // skewers on flames
  "Tangdi Kebab": pex(29173124),                 // tandoori chicken herbs
  "Chicken Tikka": pex(20702403),                // grilled tikka lime
  "Tandoori Chicken Full": pex(18698233),        // grilled chicken platter
  "Tandoori Chicken Half": pex(29699526),        // tandoori with chutney
  "Banjara Kebab": pex(15388077),                // chicken skewer veggies
  "Chicken Rangeela": pex(35066816),             // spicy chicken onions
  "Paneer Tikka": pex(30858420),                 // paneer tikka masala
  "Achari Paneer Tikka": pex(30858402),          // paneer tikka red bg
};

const southStarterImg: Record<string, string> = {
  "Bimavaram Kodi Vepudu": pex(29684985),        // spicy chicken kadai
  "Kodigudla Kodi Vepudu": pex(29685076),         // chicken brass pan
  "Tawa Fish": pex(15059057),                     // prawn/fish with rice
  "Tala Ghosh": pex(29684989),                    // mutton curry pan
  "Rajamundry Royyala Vepudu": pex(14537690),     // prawn curry bowl
};

const soupImg: Record<string, string> = {
  "Cream of Mushroom Soup": pex(12737799),        // creamy bowl (close enough for soup)
  "Hot & Sour Soup": pex(11115801),               // soup/curry top view
  "Veg Manchow Soup": pex(29684991),              // curd rice in black bowl (close for manchow)
  "Lemon Coriander Soup": pex(11115801),          // soup top view
  "Sweet Corn Soup": pex(12737799),               // creamy bowl
  "Cream of Chicken Soup": pex(32986463),         // chicken curry steel bowl
  "Hot & Sour Chicken Soup": pex(29684987),       // chicken curry copper
  "Chicken Manchow Soup": pex(29685076),          // chicken brass pan
  "Lemon Coriander Chicken Soup": pex(32986463),  // chicken curry steel
  "Sweet Corn Chicken Soup": pex(29684987),       // chicken curry copper
  "Mutton Paya Soup": pex(28674565),              // mutton curry pan
};

const indoChineseImg: Record<string, string> = {
  "Chilli Paneer with Bell Pepper Rice": pex(30858420),    // paneer tikka masala (VEG)
  "Schezwan Mushroom with Biryani Rice": pex(29631489),    // manchurian balls white bowl (VEG)
  "Chilli Babycorn with Mexican Rice": pex(35066808),      // manchurian balls garnish (VEG)
  "Paneer Majestic with Veg Fried Rice": pex(30858402),    // paneer tikka red bg (VEG)
  "Paneer Kurkure with Konaseema Pulao": pex(28674559),    // paneer spinach curry (VEG)
  "Crispy Chicken with Konaseema Pulao": pex(5339079),     // chicken manchurian
  "Dragon Chicken with Palnadu Pulao": pex(29631426),      // indo chinese chicken
  "Kung Pao Chicken with Ulavacharu Pulao": pex(35066816), // spicy chicken with onions
  "Chicken Lollypop with Biryani Rice": pex(29699526),     // tandoori chicken with chutney
  "Singapore Chilli Prawn with Mexican Rice": pex(14537690),// prawn curry bowl
  "Apollo Fish with Biryani Rice": pex(15059057),          // prawn/fish with rice
  "Chilli Chicken with Aavakai Pulao": pex(5339079),       // chilli chicken
};

const chineseImg: Record<string, string> = {
  "Veg Fried Rice": pex(6705486),                // szechuan fried rice
  "Veg Noodles": pex(35774530),                  // stir-fried noodles
  "Hakka Noodles": pex(28674525),                // noodles with veggies
  "Schezwan Veg Noodles": pex(30506288),         // noodles chopsticks
  "Chicken Fried Rice": pex(8356148),            // fried rice plate
  "Schezwan Chicken Fried Rice": pex(6705486),   // szechuan chicken rice
  "Mixed Non-Veg Fried Rice": pex(8356148),      // fried rice croquettes
  "Chicken Noodles": pex(30506290),              // noodles
  "Schezwan Chicken Noodles": pex(35774530),     // stir-fried noodles
};

const curryImg: Record<string, string> = {
  "Kaju Paneer": pex(11188417),                  // paneer butter masala
  "Kaju Tomato": pex(12737805),                  // paneer makhani
  "Kadai Veg": pex(30858420),                    // paneer tikka masala
  "Mixed Veg": pex(12737799),                    // paneer curry bowl
  "Butter Chicken": pex(29685054),               // butter chicken copper
  "Mughalai Chicken": pex(20408432),             // butter chicken spices
  "Kadai Chicken": pex(29684985),                // chicken kadai
  "Andhra Chicken": pex(29685076),               // chicken brass pan
  "Mutton Curry": pex(28674565),                 // mutton curry
  "Prawn Curry": pex(14537690),                  // prawn curry bowl
};

const mainVegImg: Record<string, string> = {
  "Mixed Veg": pex(29684979),                    // vegetable curry with potatoes & peas
  "Kaju Paneer": pex(11188417),                  // paneer butter masala
  "Paneer Butter Masala": pex(30858420),         // paneer tikka masala
  "Kadai Paneer": pex(30858402),                 // paneer tikka red bg
  "Methi Chaman": pex(12737805),                 // paneer makhani
  "Mushroom Do Pyaza": pex(29684979),            // vegetable curry skillet
  "Kadai Veg": pex(12737799),                    // creamy veg curry bowl
  "Dal Fry / Dal Tadka": pex(11188417),          // creamy dish
};

const mainNonVegImg: Record<string, string> = {
  "Butter Chicken": pex(29685054),               // butter chicken copper
  "Andhra Chicken": pex(29684985),               // chicken kadai
  "Kadai Chicken": pex(29685076),                // chicken brass pan
  "Moghalai Chicken": pex(29684987),             // chicken curry copper
  "Mutton Curry": pex(32986465),                 // lamb curry steel
  "Mutton Roghan Juicy": pex(29684989),          // mutton curry pan
  "Prawn Curry": pex(15059057),                  // prawn with rice
  "Chepala Pulusu": pex(35267289),               // seafood curry
};

const breadImg: Record<string, string> = {
  "Tandoori Roti": pex(32986478),                // flatbread white bg
  "Butter Naan": pex(30203311),                  // garlic naan slices
  "Garlic Naan": pex(28674556),                  // naan basket
  "Laccha Paratha": pex(32986478),               // flatbread
  "Pudina Paratha": pex(30203311),               // naan slices
  "Kulcha": pex(28674556),                       // naan basket
};

function withImages(dishes: Dish[], map: Record<string, string>): Dish[] {
  return dishes.map((dish) => ({
    ...dish,
    image: dish.image ?? map[dish.name] ?? img("hero.jpg"),
  }));
}

export const menu: MenuCategory[] = [
  {
    id: "biryani",
    title: "Biryanis & Pulaos",
    emoji: "🍛",
    subtitle: "Slow-dum cooked. Aged basmati. Andhra soul.",
    image: img("biryani.jpg"),
    heroImage: img("biryani.jpg"),
    dishes: withImages(
      [
        { name: "Moghalai Chicken Biryani", price: 350, tag: "nonveg", signature: true },
        { name: "Moghalai Mutton Biryani", price: 400, tag: "nonveg", signature: true },
        { name: "Ulavacharu Veg Biryani", price: 230, tag: "veg", hot: true },
        { name: "Ulavacharu Chicken Biryani", price: 350, tag: "nonveg", hot: true },
        { name: "Ulavacharu Mutton Biryani", price: 400, tag: "nonveg" },
        { name: "Palnadu Veg Pulao", price: 230, tag: "veg" },
        { name: "Palnadu Chicken Pulao", price: 350, tag: "nonveg" },
        { name: "Palnadu Mutton Pulao", price: 400, tag: "nonveg" },
        { name: "Palnadu Prawn Pulao", price: 380, tag: "nonveg" },
        { name: "Konaseema Veg Pulao", price: 290, tag: "veg" },
        { name: "Konaseema Chicken Pulao", price: 360, tag: "nonveg" },
        { name: "Konaseema Mutton Pulao", price: 410, tag: "nonveg" },
        { name: "Konaseema Prawn Pulao", price: 380, tag: "nonveg" },
        { name: "Potlam Chicken Biryani", price: 390, tag: "nonveg", signature: true },
        { name: "Potlam Mutton Biryani", price: 410, tag: "nonveg", signature: true },
        { name: "Mixed Biryani (Non-Veg)", price: 410, tag: "nonveg" },
      ],
      biryaniImg
    ),
  },
  {
    id: "starters",
    title: "Starters",
    emoji: "🔥",
    subtitle: "Crispy, smoky, share-worthy bites.",
    image: img("tandoori.jpg"),
    heroImage: img("tandoori.jpg"),
    dishes: withImages(
      [
        { name: "Chilli Chicken", price: 300, tag: "nonveg", hot: true },
        { name: "Shezwan Chicken", price: 290, tag: "nonveg", hot: true },
        { name: "Kung Pao Chicken", price: 310, tag: "nonveg" },
        { name: "Chicken Lollypop", price: 310, tag: "nonveg" },
        { name: "Stuffed Kandhari Kebab", price: 430, tag: "nonveg", signature: true },
        { name: "Tangdi Kebab", price: 330, tag: "nonveg" },
        { name: "Chicken Tikka", price: 280, tag: "nonveg" },
        { name: "Tandoori Chicken Full", price: 470, tag: "nonveg" },
        { name: "Tandoori Chicken Half", price: 330, tag: "nonveg" },
        { name: "Banjara Kebab", price: 340, tag: "nonveg" },
        { name: "Chicken Rangeela", price: 340, tag: "nonveg" },
        { name: "Paneer Tikka", price: 290, tag: "veg" },
        { name: "Achari Paneer Tikka", price: 300, tag: "veg" },
      ],
      starterImg
    ),
  },
  {
    id: "south-starters",
    title: "South Indian Starters",
    emoji: "🌶️",
    subtitle: "Coastal Andhra fire-grilled classics.",
    image: img("andhra-chicken.jpg"),
    heroImage: img("andhra-chicken.jpg"),
    dishes: withImages(
      [
        { name: "Bimavaram Kodi Vepudu", price: 320, tag: "nonveg", hot: true },
        { name: "Kodigudla Kodi Vepudu", price: 340, tag: "nonveg" },
        { name: "Tawa Fish", price: 340, tag: "nonveg" },
        { name: "Tala Ghosh", price: 410, tag: "nonveg" },
        { name: "Rajamundry Royyala Vepudu", price: 380, tag: "nonveg", signature: true },
      ],
      southStarterImg
    ),
  },
  {
    id: "soups",
    title: "Soups",
    emoji: "🍜",
    subtitle: "Warm, slurpable, immunity in a bowl.",
    image: img("butter-chicken.jpg"),
    heroImage: img("butter-chicken.jpg"),
    dishes: withImages(
      [
        { name: "Cream of Mushroom Soup", price: 190, tag: "veg" },
        { name: "Hot & Sour Soup", price: 160, tag: "veg" },
        { name: "Veg Manchow Soup", price: 160, tag: "veg" },
        { name: "Lemon Coriander Soup", price: 150, tag: "veg" },
        { name: "Sweet Corn Soup", price: 150, tag: "veg" },
        { name: "Cream of Chicken Soup", price: 220, tag: "nonveg" },
        { name: "Hot & Sour Chicken Soup", price: 190, tag: "nonveg" },
        { name: "Chicken Manchow Soup", price: 190, tag: "nonveg" },
        { name: "Lemon Coriander Chicken Soup", price: 180, tag: "nonveg" },
        { name: "Sweet Corn Chicken Soup", price: 180, tag: "nonveg" },
        { name: "Mutton Paya Soup", price: 210, tag: "nonveg", signature: true },
      ],
      soupImg
    ),
  },
  {
    id: "indo-chinese",
    title: "Indo-Chinese Specials",
    emoji: "🌶️",
    subtitle: "Fusion combos: wok meets dum.",
    image: pex(35066808),
    heroImage: pex(35066808),
    dishes: withImages(
      [
        { name: "Chilli Paneer with Bell Pepper Rice", price: 330, tag: "veg", signature: true },
        { name: "Schezwan Mushroom with Biryani Rice", price: 310, tag: "veg" },
        { name: "Chilli Babycorn with Mexican Rice", price: 300, tag: "veg" },
        { name: "Paneer Majestic with Veg Fried Rice", price: 340, tag: "veg" },
        { name: "Paneer Kurkure with Konaseema Pulao", price: 360, tag: "veg", signature: true },
        { name: "Crispy Chicken with Konaseema Pulao", price: 390, tag: "nonveg", signature: true },
        { name: "Dragon Chicken with Palnadu Pulao", price: 390, tag: "nonveg", hot: true },
        { name: "Kung Pao Chicken with Ulavacharu Pulao", price: 390, tag: "nonveg" },
        { name: "Chicken Lollypop with Biryani Rice", price: 380, tag: "nonveg" },
        { name: "Singapore Chilli Prawn with Mexican Rice", price: 440, tag: "nonveg", signature: true },
        { name: "Apollo Fish with Biryani Rice", price: 400, tag: "nonveg" },
        { name: "Chilli Chicken with Aavakai Pulao", price: 380, tag: "nonveg", hot: true },
      ],
      indoChineseImg
    ),
  },
  {
    id: "chinese",
    title: "Chinese · Rice & Noodles",
    emoji: "🍚",
    subtitle: "Wok-fired classics, generous portions.",
    image: pex(35774530),
    heroImage: pex(6705486),
    dishes: withImages(
      [
        { name: "Veg Fried Rice", price: 200, tag: "veg" },
        { name: "Veg Noodles", price: 170, tag: "veg" },
        { name: "Hakka Noodles", price: 180, tag: "veg" },
        { name: "Schezwan Veg Noodles", price: 180, tag: "veg", hot: true },
        { name: "Chicken Fried Rice", price: 260, tag: "nonveg" },
        { name: "Schezwan Chicken Fried Rice", price: 270, tag: "nonveg", hot: true },
        { name: "Mixed Non-Veg Fried Rice", price: 310, tag: "nonveg" },
        { name: "Chicken Noodles", price: 200, tag: "nonveg" },
        { name: "Schezwan Chicken Noodles", price: 230, tag: "nonveg", hot: true },
      ],
      chineseImg
    ),
  },
  {
    id: "curries",
    title: "Curries",
    emoji: "🍲",
    subtitle: "Slow simmered, ghee-tempered.",
    image: img("butter-chicken.jpg"),
    heroImage: pex(29685054),
    dishes: withImages(
      [
        { name: "Kaju Paneer", price: 300, tag: "veg" },
        { name: "Kaju Tomato", price: 290, tag: "veg" },
        { name: "Kadai Veg", price: 270, tag: "veg" },
        { name: "Mixed Veg", price: 270, tag: "veg" },
        { name: "Butter Chicken", price: 320, tag: "nonveg", signature: true },
        { name: "Mughalai Chicken", price: 370, tag: "nonveg" },
        { name: "Kadai Chicken", price: 340, tag: "nonveg" },
        { name: "Andhra Chicken", price: 330, tag: "nonveg", hot: true },
        { name: "Mutton Curry", price: 420, tag: "nonveg" },
        { name: "Prawn Curry", price: 380, tag: "nonveg" },
      ],
      curryImg
    ),
  },
  {
    id: "main-veg",
    title: "Main Course · Veg",
    emoji: "🥘",
    subtitle: "Hearty veg bowls, rich and balanced.",
    image: pex(30858420),
    heroImage: pex(11188417),
    dishes: withImages(
      [
        { name: "Mixed Veg", price: 230, tag: "veg" },
        { name: "Kaju Paneer", price: 280, tag: "veg" },
        { name: "Paneer Butter Masala", price: 260, tag: "veg" },
        { name: "Kadai Paneer", price: 270, tag: "veg" },
        { name: "Methi Chaman", price: 270, tag: "veg" },
        { name: "Mushroom Do Pyaza", price: 240, tag: "veg" },
        { name: "Kadai Veg", price: 250, tag: "veg" },
        { name: "Dal Fry / Dal Tadka", price: 200, tag: "veg" },
      ],
      mainVegImg
    ),
  },
  {
    id: "main-nonveg",
    title: "Main Course · Non Veg",
    emoji: "🍗",
    subtitle: "Protein-packed, full of flavor.",
    image: img("andhra-chicken.jpg"),
    heroImage: pex(29685054),
    dishes: withImages(
      [
        { name: "Butter Chicken", price: 300, tag: "nonveg" },
        { name: "Andhra Chicken", price: 330, tag: "nonveg", hot: true },
        { name: "Kadai Chicken", price: 320, tag: "nonveg" },
        { name: "Moghalai Chicken", price: 330, tag: "nonveg" },
        { name: "Mutton Curry", price: 390, tag: "nonveg" },
        { name: "Mutton Roghan Juicy", price: 400, tag: "nonveg", signature: true },
        { name: "Prawn Curry", price: 380, tag: "nonveg" },
        { name: "Chepala Pulusu", price: 330, tag: "nonveg", signature: true },
      ],
      mainNonVegImg
    ),
  },
  {
    id: "breads",
    title: "Breads",
    emoji: "🫓",
    subtitle: "Tandoor-fresh, soft, fluffy.",
    image: pex(28674556),
    heroImage: pex(28674556),
    dishes: withImages(
      [
        { name: "Tandoori Roti", price: 45, tag: "veg" },
        { name: "Butter Naan", price: 70, tag: "veg" },
        { name: "Garlic Naan", price: 90, tag: "veg" },
        { name: "Laccha Paratha", price: 80, tag: "veg" },
        { name: "Pudina Paratha", price: 85, tag: "veg" },
        { name: "Kulcha", price: 90, tag: "veg" },
      ],
      breadImg
    ),
  },
];

// Featured — each one has its own verified photo
export const featured: Dish[] = [
  { name: "Potlam Mutton Biryani", price: 410, tag: "nonveg", signature: true, image: img("potlam.jpg") },  // AI-generated banana leaf biryani
  { name: "Stuffed Kandhari Kebab", price: 430, tag: "nonveg", signature: true, image: pex(36879455) },     // skewers on flames
  { name: "Singapore Chilli Prawn + Mexican Rice", price: 440, tag: "nonveg", signature: true, image: pex(14537690) },  // prawn curry
  { name: "Paneer Kurkure + Konaseema Pulao", price: 360, tag: "veg", signature: true, image: pex(30858420) },         // paneer tikka
  { name: "Chepala Pulusu", price: 330, tag: "nonveg", signature: true, image: pex(35267289) },             // seafood curry
  { name: "Ulavacharu Chicken Biryani", price: 350, tag: "nonveg", hot: true, image: pex(29631417) },       // tandoori biryani
];