// ────────────────────────────────────────────────────────────────────────
// Jaya Laxmi Foods — local data layer (prototype "database")
// ────────────────────────────────────────────────────────────────────────

export type Role = "admin" | "staff" | "customer";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  phone?: string;
};

export type RawMaterial = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  supplier: string;
  costPerUnit: number;
  updatedAt: string;
};

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  veg: boolean;
  available: boolean;
  description?: string;
};

export type OrderItem = {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
};

export type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled";

export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  type: "dine-in" | "takeaway" | "delivery";
  note?: string;
  createdAt: string;
};

const KEY = "jl_foods_db_v6";
const PREVIOUS_KEY = "jl_foods_db_v5";
type DB = { users: User[]; rawMaterials: RawMaterial[]; menuItems: MenuItem[]; orders: Order[] };
const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();

function seed(): DB {
  return {
    users: [
      { id: "u-admin", name: "Lakshmi Devi", email: "admin@jayalaxmi.com", password: "admin123", role: "admin", phone: "7794916742" },
      { id: "u-staff", name: "Madhu (Counter)", email: "staff@jayalaxmi.com", password: "staff123", role: "staff", phone: "7386957978" },
      { id: "u-cust", name: "Ravi Kumar", email: "customer@jayalaxmi.com", password: "cust123", role: "customer", phone: "9000000000" },
    ],
    rawMaterials: [
      // FOODS & GRAINS
      { id: uid(), name: "Aged Basmati Rice", category: "Foods & Grains", quantity: 120, unit: "kg", reorderLevel: 40, supplier: "Punjab Rice Co.", costPerUnit: 95, updatedAt: now() },
      { id: uid(), name: "Sona Masoori Rice", category: "Foods & Grains", quantity: 80, unit: "kg", reorderLevel: 30, supplier: "Local Mill", costPerUnit: 65, updatedAt: now() },
      { id: uid(), name: "Toor Dal (Pigeon Peas)", category: "Foods & Grains", quantity: 45, unit: "kg", reorderLevel: 20, supplier: "Wholesale Market", costPerUnit: 140, updatedAt: now() },
      { id: uid(), name: "Chana Dal", category: "Foods & Grains", quantity: 25, unit: "kg", reorderLevel: 15, supplier: "Wholesale Market", costPerUnit: 110, updatedAt: now() },
      
      // MEAT & SEAFOOD
      { id: uid(), name: "Fresh Chicken", category: "Meat & Seafood", quantity: 35, unit: "kg", reorderLevel: 25, supplier: "Vizag Poultry", costPerUnit: 210, updatedAt: now() },
      { id: uid(), name: "Mutton (Goat)", category: "Meat & Seafood", quantity: 18, unit: "kg", reorderLevel: 20, supplier: "Coastal Meats", costPerUnit: 720, updatedAt: now() },
      { id: uid(), name: "Fresh Prawns", category: "Meat & Seafood", quantity: 12, unit: "kg", reorderLevel: 10, supplier: "Vizag Harbour", costPerUnit: 540, updatedAt: now() },
      { id: uid(), name: "Rohu Fish", category: "Meat & Seafood", quantity: 15, unit: "kg", reorderLevel: 10, supplier: "Vizag Harbour", costPerUnit: 280, updatedAt: now() },

      // DAIRY
      { id: uid(), name: "Fresh Paneer", category: "Dairy", quantity: 22, unit: "kg", reorderLevel: 15, supplier: "Local Dairy", costPerUnit: 320, updatedAt: now() },
      { id: uid(), name: "Pure Desi Ghee", category: "Dairy", quantity: 30, unit: "L", reorderLevel: 12, supplier: "Local Dairy", costPerUnit: 560, updatedAt: now() },
      { id: uid(), name: "Fresh Curd (Yogurt)", category: "Dairy", quantity: 40, unit: "kg", reorderLevel: 20, supplier: "Local Dairy", costPerUnit: 60, updatedAt: now() },

      // SPICES (The heart of the kitchen)
      { id: uid(), name: "Kashmiri Red Chilli Powder", category: "Spices", quantity: 8, unit: "kg", reorderLevel: 5, supplier: "Spice House", costPerUnit: 480, updatedAt: now() },
      { id: uid(), name: "Turmeric Powder (Haldi)", category: "Spices", quantity: 6, unit: "kg", reorderLevel: 4, supplier: "Spice House", costPerUnit: 220, updatedAt: now() },
      { id: uid(), name: "Coriander Powder (Dhania)", category: "Spices", quantity: 10, unit: "kg", reorderLevel: 6, supplier: "Spice House", costPerUnit: 180, updatedAt: now() },
      { id: uid(), name: "Garam Masala (Whole)", category: "Spices", quantity: 4, unit: "kg", reorderLevel: 3, supplier: "Spice House", costPerUnit: 850, updatedAt: now() },
      { id: uid(), name: "Cardamom (Elaichi)", category: "Spices", quantity: 1.5, unit: "kg", reorderLevel: 1, supplier: "Kerala Spices", costPerUnit: 2200, updatedAt: now() },
      { id: uid(), name: "Cloves (Laung)", category: "Spices", quantity: 1, unit: "kg", reorderLevel: 0.5, supplier: "Kerala Spices", costPerUnit: 1200, updatedAt: now() },
      { id: uid(), name: "Cinnamon Sticks (Dalchini)", category: "Spices", quantity: 2, unit: "kg", reorderLevel: 1, supplier: "Kerala Spices", costPerUnit: 600, updatedAt: now() },
      { id: uid(), name: "Star Anise", category: "Spices", quantity: 1, unit: "kg", reorderLevel: 0.5, supplier: "Kerala Spices", costPerUnit: 900, updatedAt: now() },

      // VEGETABLES
      { id: uid(), name: "Onions", category: "Vegetables", quantity: 60, unit: "kg", reorderLevel: 30, supplier: "Rythu Bazaar", costPerUnit: 35, updatedAt: now() },
      { id: uid(), name: "Tomatoes", category: "Vegetables", quantity: 40, unit: "kg", reorderLevel: 20, supplier: "Rythu Bazaar", costPerUnit: 40, updatedAt: now() },
      { id: uid(), name: "Green Chillies", category: "Vegetables", quantity: 10, unit: "kg", reorderLevel: 5, supplier: "Rythu Bazaar", costPerUnit: 60, updatedAt: now() },
      { id: uid(), name: "Ginger & Garlic Paste", category: "Vegetables", quantity: 15, unit: "kg", reorderLevel: 8, supplier: "Local Prep", costPerUnit: 120, updatedAt: now() },
    ],
    menuItems: [
      // ── Biryanis & Pulaos (16 items) ──
      { id: uid(), name: "Moghalai Chicken Biryani", category: "Biryani & Pulao", price: 350, veg: false, available: true, description: "Royal Mughal-style dum biryani with fragrant basmati & tender chicken." },
      { id: uid(), name: "Moghalai Mutton Biryani", category: "Biryani & Pulao", price: 400, veg: false, available: true, description: "Slow-dum mutton biryani with aged basmati and whole spices." },
      { id: uid(), name: "Ulavacharu Veg Biryani", category: "Biryani & Pulao", price: 230, veg: true, available: true, description: "Horse gram broth veg biryani — earthy, bold & uniquely coastal." },
      { id: uid(), name: "Ulavacharu Chicken Biryani", category: "Biryani & Pulao", price: 350, veg: false, available: true, description: "Chicken biryani infused with tangy ulavacharu broth." },
      { id: uid(), name: "Ulavacharu Mutton Biryani", category: "Biryani & Pulao", price: 400, veg: false, available: true, description: "Mutton dum biryani with horse gram broth and Andhra spices." },
      { id: uid(), name: "Palnadu Veg Pulao", category: "Biryani & Pulao", price: 230, veg: true, available: true, description: "Aromatic veg pulao from the Palnadu region." },
      { id: uid(), name: "Palnadu Chicken Pulao", category: "Biryani & Pulao", price: 350, veg: false, available: true, description: "Tender chicken pulao with Palnadu-style spice blend." },
      { id: uid(), name: "Palnadu Mutton Pulao", category: "Biryani & Pulao", price: 400, veg: false, available: true, description: "Slow-cooked mutton pulao with rich Palnadu masala." },
      { id: uid(), name: "Palnadu Prawn Pulao", category: "Biryani & Pulao", price: 380, veg: false, available: true, description: "Coastal prawn pulao with aromatic Palnadu spices." },
      { id: uid(), name: "Konaseema Veg Pulao", category: "Biryani & Pulao", price: 290, veg: true, available: true, description: "Green pulao from the Godavari delta with fresh herbs." },
      { id: uid(), name: "Konaseema Chicken Pulao", category: "Biryani & Pulao", price: 360, veg: false, available: true, description: "Fragrant chicken pulao with Konaseema green paste." },
      { id: uid(), name: "Konaseema Mutton Pulao", category: "Biryani & Pulao", price: 410, veg: false, available: true, description: "Rich mutton pulao with Konaseema herbs and ghee." },
      { id: uid(), name: "Konaseema Prawn Pulao", category: "Biryani & Pulao", price: 380, veg: false, available: true, description: "Prawn pulao with Konaseema coastal spice blend." },
      { id: uid(), name: "Potlam Chicken Biryani", category: "Biryani & Pulao", price: 390, veg: false, available: true, description: "Tied & steamed in banana leaf — smoky, juicy, unforgettable." },
      { id: uid(), name: "Potlam Mutton Biryani", category: "Biryani & Pulao", price: 410, veg: false, available: true, description: "Banana leaf wrapped mutton biryani, dum-cooked perfection." },
      { id: uid(), name: "Mixed Biryani (Non-Veg)", category: "Biryani & Pulao", price: 410, veg: false, available: true, description: "Best of everything — chicken, mutton & more in one pot." },

      // ── Starters (13 items) ──
      { id: uid(), name: "Chilli Chicken", category: "Starters", price: 300, veg: false, available: true, description: "Crispy chicken tossed in spicy chilli sauce with peppers." },
      { id: uid(), name: "Shezwan Chicken", category: "Starters", price: 290, veg: false, available: true, description: "Fiery Schezwan-sauced chicken with bold heat." },
      { id: uid(), name: "Kung Pao Chicken", category: "Starters", price: 310, veg: false, available: true, description: "Crunchy peanuts, dried chillies & wok-tossed chicken." },
      { id: uid(), name: "Chicken Lollypop", category: "Starters", price: 310, veg: false, available: true, description: "Crispy drumettes with tangy dipping sauce." },
      { id: uid(), name: "Stuffed Kandhari Kebab", category: "Starters", price: 430, veg: false, available: true, description: "Hand-pounded, kandhari-spiced, char-grilled signature kebab." },
      { id: uid(), name: "Tangdi Kebab", category: "Starters", price: 330, veg: false, available: true, description: "Marinated chicken legs, tandoor-roasted to perfection." },
      { id: uid(), name: "Chicken Tikka", category: "Starters", price: 280, veg: false, available: true, description: "Boneless chicken chunks marinated and grilled in tandoor." },
      { id: uid(), name: "Tandoori Chicken Full", category: "Starters", price: 470, veg: false, available: true, description: "Full clay-oven roasted chicken with smoky perfection." },
      { id: uid(), name: "Tandoori Chicken Half", category: "Starters", price: 330, veg: false, available: true, description: "Half portion of our signature tandoori chicken." },
      { id: uid(), name: "Banjara Kebab", category: "Starters", price: 340, veg: false, available: true, description: "Rustic-style charcoal kebab with nomadic spice blend." },
      { id: uid(), name: "Chicken Rangeela", category: "Starters", price: 340, veg: false, available: true, description: "Colourful spiced chicken with bell peppers & onions." },
      { id: uid(), name: "Paneer Tikka", category: "Starters", price: 290, veg: true, available: true, description: "Char-grilled marinated paneer cubes with mint chutney." },
      { id: uid(), name: "Achari Paneer Tikka", category: "Starters", price: 300, veg: true, available: true, description: "Pickle-marinated paneer grilled to smoky perfection." },

      // ── South Indian Starters (5 items) ──
      { id: uid(), name: "Bimavaram Kodi Vepudu", category: "South Indian Starters", price: 320, veg: false, available: true, description: "Fiery Andhra-style chicken fry from Bhimavaram." },
      { id: uid(), name: "Kodigudla Kodi Vepudu", category: "South Indian Starters", price: 340, veg: false, available: true, description: "Crispy egg-coated chicken fry, Andhra special." },
      { id: uid(), name: "Tawa Fish", category: "South Indian Starters", price: 340, veg: false, available: true, description: "Pan-seared fish with coastal masala on a hot tawa." },
      { id: uid(), name: "Tala Ghosh", category: "South Indian Starters", price: 410, veg: false, available: true, description: "Deep-fried mutton ribs with crunchy spice coating." },
      { id: uid(), name: "Rajamundry Royyala Vepudu", category: "South Indian Starters", price: 380, veg: false, available: true, description: "Rajahmundry-style prawn fry with curry leaves & chillies." },

      // ── Soups Veg (5 items) ──
      { id: uid(), name: "Cream of Mushroom Soup", category: "Soups", price: 190, veg: true, available: true, description: "Velvety mushroom soup with cream and herbs." },
      { id: uid(), name: "Hot & Sour Soup (Veg)", category: "Soups", price: 160, veg: true, available: true, description: "Tangy, spicy clear soup with vegetables." },
      { id: uid(), name: "Veg Manchow Soup", category: "Soups", price: 160, veg: true, available: true, description: "Thick Indo-Chinese soup with crispy noodle topping." },
      { id: uid(), name: "Lemon Coriander Soup", category: "Soups", price: 150, veg: true, available: true, description: "Light, refreshing soup with lemon and fresh coriander." },
      { id: uid(), name: "Sweet Corn Soup (Veg)", category: "Soups", price: 150, veg: true, available: true, description: "Creamy sweet corn soup with a hint of pepper." },

      // ── Soups Non-Veg (6 items) ──
      { id: uid(), name: "Cream of Chicken Soup", category: "Soups", price: 220, veg: false, available: true, description: "Rich creamy chicken soup with herbs." },
      { id: uid(), name: "Hot & Sour Chicken Soup", category: "Soups", price: 190, veg: false, available: true, description: "Spicy tangy chicken soup with vegetables." },
      { id: uid(), name: "Chicken Manchow Soup", category: "Soups", price: 190, veg: false, available: true, description: "Thick chicken soup with crispy noodle topping." },
      { id: uid(), name: "Lemon Coriander Chicken Soup", category: "Soups", price: 180, veg: false, available: true, description: "Light chicken broth with lemon and coriander." },
      { id: uid(), name: "Sweet Corn Chicken Soup", category: "Soups", price: 180, veg: false, available: true, description: "Creamy sweet corn soup with shredded chicken." },
      { id: uid(), name: "Mutton Paya Soup", category: "Soups", price: 210, veg: false, available: true, description: "Traditional bone broth soup — rich, hearty & healing." },

      // ── Indo-Chinese Veg (5 items) ──
      { id: uid(), name: "Chilli Paneer + Bell Pepper Rice", category: "Indo-Chinese", price: 330, veg: true, available: true, description: "Spicy paneer with colourful bell pepper rice." },
      { id: uid(), name: "Schezwan Mushroom + Biryani Rice", category: "Indo-Chinese", price: 310, veg: true, available: true, description: "Fiery mushroom with fragrant biryani rice." },
      { id: uid(), name: "Chilli Babycorn + Mexican Rice", category: "Indo-Chinese", price: 300, veg: true, available: true, description: "Crispy babycorn with zesty Mexican-style rice." },
      { id: uid(), name: "Paneer Majestic + Veg Fried Rice", category: "Indo-Chinese", price: 340, veg: true, available: true, description: "Crispy paneer strips with wok-fried vegetable rice." },
      { id: uid(), name: "Paneer Kurkure + Konaseema Pulao", category: "Indo-Chinese", price: 360, veg: true, available: true, description: "Crunchy paneer with aromatic Konaseema pulao." },

      // ── Indo-Chinese Non-Veg (7 items) ──
      { id: uid(), name: "Crispy Chicken + Konaseema Pulao", category: "Indo-Chinese", price: 390, veg: false, available: true, description: "Golden crispy chicken with fragrant Konaseema pulao." },
      { id: uid(), name: "Dragon Chicken + Palnadu Pulao", category: "Indo-Chinese", price: 390, veg: false, available: true, description: "Fiery dragon chicken with aromatic Palnadu pulao." },
      { id: uid(), name: "Kung Pao Chicken + Ulavacharu Pulao", category: "Indo-Chinese", price: 390, veg: false, available: true, description: "Crunchy kung pao chicken with tangy ulavacharu pulao." },
      { id: uid(), name: "Chicken Lollypop + Biryani Rice", category: "Indo-Chinese", price: 380, veg: false, available: true, description: "Crispy drumettes with flavourful biryani rice." },
      { id: uid(), name: "Singapore Chilli Prawn + Mexican Rice", category: "Indo-Chinese", price: 440, veg: false, available: true, description: "Smoky wok prawns over zesty Mexican rice — fusion done right." },
      { id: uid(), name: "Apollo Fish + Biryani Rice", category: "Indo-Chinese", price: 400, veg: false, available: true, description: "Crispy Apollo-style fish with fragrant biryani rice." },
      { id: uid(), name: "Chilli Chicken + Aavakai Pulao", category: "Indo-Chinese", price: 380, veg: false, available: true, description: "Spicy chilli chicken with tangy mango pickle pulao." },

      // ── Chinese Rice & Noodles (9 items) ──
      { id: uid(), name: "Veg Fried Rice", category: "Chinese", price: 200, veg: true, available: true, description: "Classic wok-fried rice with mixed vegetables." },
      { id: uid(), name: "Veg Noodles", category: "Chinese", price: 170, veg: true, available: true, description: "Stir-fried noodles with fresh vegetables." },
      { id: uid(), name: "Hakka Noodles", category: "Chinese", price: 180, veg: true, available: true, description: "Indo-Chinese style hakka noodles with soy & vinegar." },
      { id: uid(), name: "Schezwan Veg Noodles", category: "Chinese", price: 180, veg: true, available: true, description: "Spicy Schezwan sauce tossed noodles with vegetables." },
      { id: uid(), name: "Chicken Fried Rice", category: "Chinese", price: 260, veg: false, available: true, description: "Wok-fried rice with tender chicken pieces." },
      { id: uid(), name: "Schezwan Chicken Fried Rice", category: "Chinese", price: 270, veg: false, available: true, description: "Fiery Schezwan-flavoured chicken fried rice." },
      { id: uid(), name: "Mixed Non-Veg Fried Rice", category: "Chinese", price: 310, veg: false, available: true, description: "Loaded fried rice with chicken, egg & prawns." },
      { id: uid(), name: "Chicken Noodles", category: "Chinese", price: 200, veg: false, available: true, description: "Stir-fried noodles with chicken and vegetables." },
      { id: uid(), name: "Schezwan Chicken Noodles", category: "Chinese", price: 230, veg: false, available: true, description: "Fiery Schezwan chicken noodles with bold heat." },

      // ── Curries (10 items) ──
      { id: uid(), name: "Kaju Paneer", category: "Curries", price: 300, veg: true, available: true, description: "Creamy cashew-paneer curry with rich gravy." },
      { id: uid(), name: "Kaju Tomato", category: "Curries", price: 290, veg: true, available: true, description: "Tangy tomato curry with cashew cream base." },
      { id: uid(), name: "Kadai Veg", category: "Curries", price: 270, veg: true, available: true, description: "Mixed vegetables in smoky kadai-roasted spices." },
      { id: uid(), name: "Mixed Veg Curry", category: "Curries", price: 270, veg: true, available: true, description: "Garden-fresh mixed vegetables in aromatic gravy." },
      { id: uid(), name: "Butter Chicken", category: "Curries", price: 320, veg: false, available: true, description: "Silky tomato-butter gravy with tandoori chicken pieces." },
      { id: uid(), name: "Mughalai Chicken", category: "Curries", price: 370, veg: false, available: true, description: "Rich Mughal-style chicken curry with cream and nuts." },
      { id: uid(), name: "Kadai Chicken", category: "Curries", price: 340, veg: false, available: true, description: "Chicken cooked in smoky kadai-roasted spices." },
      { id: uid(), name: "Andhra Chicken", category: "Curries", price: 330, veg: false, available: true, description: "Fiery Andhra-style chicken curry with green chillies." },
      { id: uid(), name: "Mutton Curry", category: "Curries", price: 420, veg: false, available: true, description: "Slow-cooked mutton in rich, spiced gravy." },
      { id: uid(), name: "Prawn Curry", category: "Curries", price: 380, veg: false, available: true, description: "Coastal prawn curry with coconut and tamarind." },

      // ── Main Course Veg (8 items) ──
      { id: uid(), name: "Mixed Veg", category: "Main Course", price: 230, veg: true, available: true, description: "Seasonal vegetables in a light, balanced gravy." },
      { id: uid(), name: "Kaju Paneer (Main)", category: "Main Course", price: 280, veg: true, available: true, description: "Paneer and cashews in a creamy main-course gravy." },
      { id: uid(), name: "Paneer Butter Masala", category: "Main Course", price: 260, veg: true, available: true, description: "Paneer cubes in rich, creamy tomato-butter sauce." },
      { id: uid(), name: "Kadai Paneer", category: "Main Course", price: 270, veg: true, available: true, description: "Paneer in smoky kadai masala with bell peppers." },
      { id: uid(), name: "Methi Chaman", category: "Main Course", price: 270, veg: true, available: true, description: "Paneer cooked with fresh fenugreek leaves." },
      { id: uid(), name: "Mushroom Do Pyaza", category: "Main Course", price: 240, veg: true, available: true, description: "Mushrooms with double onion in tangy masala." },
      { id: uid(), name: "Kadai Veg (Main)", category: "Main Course", price: 250, veg: true, available: true, description: "Mixed vegetables in kadai-roasted spice gravy." },
      { id: uid(), name: "Dal Fry / Dal Tadka", category: "Main Course", price: 200, veg: true, available: true, description: "Tempered yellow lentils with ghee tadka." },

      // ── Main Course Non-Veg (8 items) ──
      { id: uid(), name: "Butter Chicken (Main)", category: "Main Course", price: 300, veg: false, available: true, description: "Creamy butter chicken, main-course portion." },
      { id: uid(), name: "Andhra Chicken (Main)", category: "Main Course", price: 330, veg: false, available: true, description: "Fiery Andhra chicken curry, generous portion." },
      { id: uid(), name: "Kadai Chicken (Main)", category: "Main Course", price: 320, veg: false, available: true, description: "Kadai-roasted chicken, main-course serving." },
      { id: uid(), name: "Moghalai Chicken (Main)", category: "Main Course", price: 330, veg: false, available: true, description: "Rich Mughal chicken curry with cream." },
      { id: uid(), name: "Mutton Curry (Main)", category: "Main Course", price: 390, veg: false, available: true, description: "Hearty mutton curry, full meal portion." },
      { id: uid(), name: "Mutton Roghan Juicy", category: "Main Course", price: 400, veg: false, available: true, description: "Juicy Roghan-style mutton in aromatic gravy." },
      { id: uid(), name: "Prawn Curry (Main)", category: "Main Course", price: 380, veg: false, available: true, description: "Coastal prawn curry, main-course serving." },
      { id: uid(), name: "Chepala Pulusu", category: "Main Course", price: 330, veg: false, available: true, description: "Traditional Andhra fish curry in tamarind gravy." },

      // ── Combos (12 items) ──
      { id: uid(), name: "Crispy Baby Corn + Sweet Corn Rice + 1 Roti with Veg Curry", category: "Combos", price: 490, veg: true, available: true, description: "Full veg combo meal with starter, rice, roti and curry." },
      { id: uid(), name: "Chilli Paneer + Biryani Rice + 1 Masala Kulcha with Curd", category: "Combos", price: 360, veg: true, available: true, description: "Paneer starter with biryani rice and kulcha. Value meal." },
      { id: uid(), name: "Schezwan Mushroom + Konaseema Pulao + 2 Pulkas with Kadai Veg", category: "Combos", price: 460, veg: true, available: true, description: "Mushroom starter with Konaseema pulao and kadai veg." },
      { id: uid(), name: "Veg Manchurian + Mexican Rice + 1 Garlic Naan with Baby Corn Masala", category: "Combos", price: 480, veg: true, available: true, description: "Indo-Chinese veg combo with manchurian and naan." },
      { id: uid(), name: "Paneer Majestic + Ulavacharu Biryani + 1 Aloo Paratha with Curd", category: "Combos", price: 460, veg: true, available: true, description: "Premium paneer combo with ulavacharu biryani." },
      { id: uid(), name: "Crispy Chicken + Palnadu Chicken Pulao + 1 Amritsari Kulcha with Curd", category: "Combos", price: 509, veg: false, available: true, description: "Crispy chicken with Palnadu pulao combo. Bestseller." },
      { id: uid(), name: "Singapore Prawns + Biryani Rice + 1 Garlic Naan with Chicken Curry", category: "Combos", price: 520, veg: false, available: true, description: "Premium prawn combo with biryani and chicken curry." },
      { id: uid(), name: "Thala Gosh + Konaseema Chicken Pulao + 1 Aloo Paratha with Curd", category: "Combos", price: 530, veg: false, available: true, description: "Mutton ribs with Konaseema pulao combo meal." },
      { id: uid(), name: "Fish 65 + Ulavacharu Chicken Pulao + 2 Pulkas with Chicken Do Pyaza", category: "Combos", price: 530, veg: false, available: true, description: "Fish starter with ulavacharu chicken pulao combo." },
      { id: uid(), name: "Dragon Chicken + Mexican Rice + 1 Garlic Naan with Gongura Chicken", category: "Combos", price: 520, veg: false, available: true, description: "Fiery dragon chicken fusion combo meal." },
      { id: uid(), name: "Chicken Lollypop + Biryani Rice + 1 Butter Naan with Butter Chicken", category: "Combos", price: 509, veg: false, available: true, description: "Chicken lollypop with biryani and butter chicken. Bestseller." },
      { id: uid(), name: "Mutton Sukka + Palnadu Chicken Pulao + 1 Aloo Paratha with Curd", category: "Combos", price: 509, veg: false, available: true, description: "Dry mutton fry with Palnadu pulao combo." },

      // ── Breads (6 items) ──
      { id: uid(), name: "Tandoori Roti", category: "Breads", price: 45, veg: true, available: true, description: "Whole wheat roti baked in tandoor." },
      { id: uid(), name: "Butter Naan", category: "Breads", price: 70, veg: true, available: true, description: "Soft naan brushed with melted butter." },
      { id: uid(), name: "Garlic Naan", category: "Breads", price: 90, veg: true, available: true, description: "Naan topped with roasted garlic and butter." },
      { id: uid(), name: "Laccha Paratha", category: "Breads", price: 80, veg: true, available: true, description: "Layered flaky paratha, tandoor-baked." },
      { id: uid(), name: "Pudina Paratha", category: "Breads", price: 85, veg: true, available: true, description: "Mint-flavoured layered paratha." },
      { id: uid(), name: "Kulcha", category: "Breads", price: 90, veg: true, available: true, description: "Stuffed tandoor bread, soft and fluffy." },
    ],
    orders: [
      {
        id: uid(),
        customerId: "u-cust",
        customerName: "Ravi Kumar",
        items: [{ menuItemId: "x", name: "Moghalai Chicken Biryani", price: 340, qty: 2 }],
        total: 680,
        status: "preparing",
        type: "delivery",
        note: "Extra raita please",
        createdAt: now(),
      },
    ],
  };
}

function load(): DB {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      // One-time v5 → v6 migration: preserve existing local data and add ₹10 to every menu item.
      const previousRaw = localStorage.getItem(PREVIOUS_KEY);
      if (previousRaw) {
        const previous = JSON.parse(previousRaw) as DB;
        const migrated: DB = {
          ...previous,
          menuItems: previous.menuItems.map((item) => ({ ...item, price: item.price + 10 })),
        };
        localStorage.setItem(KEY, JSON.stringify(migrated));
        return migrated;
      }

      // Clear much older demo versions and create fresh v6 data.
      localStorage.removeItem("jl_foods_db_v1");
      localStorage.removeItem("jl_foods_db_v2");
      localStorage.removeItem("jl_foods_db_v3");
      localStorage.removeItem("jl_foods_db_v4");
      const fresh = seed();
      localStorage.setItem(KEY, JSON.stringify(fresh));
      return fresh;
    }
    const data = JSON.parse(raw) as DB;
    // If menu is too small (old data), re-seed
    if (data.menuItems.length < 20) {
      const fresh = seed();
      localStorage.setItem(KEY, JSON.stringify(fresh));
      return fresh;
    }
    return data;
  } catch { return seed(); }
}
function save(db: DB) { localStorage.setItem(KEY, JSON.stringify(db)); }

export const db = {
  login(email: string, password: string): User | null {
    const data = load();
    return data.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password) ?? null;
  },
  registerCustomer(input: { name: string; email: string; password: string; phone?: string }): User | { error: string } {
    const data = load();
    if (data.users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) return { error: "Email already exists." };
    const user: User = { id: uid(), role: "customer", ...input };
    data.users.push(user); save(data); return user;
  },
  listUsers(): User[] { return load().users; },
  addUser(input: Omit<User, "id">): User {
    const data = load(); const user: User = { id: uid(), ...input }; data.users.push(user); save(data); return user;
  },
  updateUser(id: string, patch: Partial<User>) {
    const data = load(); data.users = data.users.map((u) => (u.id === id ? { ...u, ...patch } : u)); save(data);
  },
  deleteUser(id: string) { const data = load(); data.users = data.users.filter((u) => u.id !== id); save(data); },
  
  listRawMaterials(): RawMaterial[] { return load().rawMaterials; },
  addRawMaterial(input: Omit<RawMaterial, "id" | "updatedAt">): RawMaterial {
    const data = load(); const item: RawMaterial = { id: uid(), updatedAt: now(), ...input }; data.rawMaterials.unshift(item); save(data); return item;
  },
  updateRawMaterial(id: string, patch: Partial<RawMaterial>) {
    const data = load(); data.rawMaterials = data.rawMaterials.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: now() } : m)); save(data);
  },
  deleteRawMaterial(id: string) { const data = load(); data.rawMaterials = data.rawMaterials.filter((m) => m.id !== id); save(data); },

  listMenuItems(): MenuItem[] { return load().menuItems; },
  addMenuItem(input: Omit<MenuItem, "id">): MenuItem {
    const data = load(); const item: MenuItem = { id: uid(), ...input }; data.menuItems.unshift(item); save(data); return item;
  },
  updateMenuItem(id: string, patch: Partial<MenuItem>) {
    const data = load(); data.menuItems = data.menuItems.map((m) => (m.id === id ? { ...m, ...patch } : m)); save(data);
  },
  deleteMenuItem(id: string) { const data = load(); data.menuItems = data.menuItems.filter((m) => m.id !== id); save(data); },

  listOrders(): Order[] { return load().orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)); },
  listOrdersByCustomer(customerId: string): Order[] { return this.listOrders().filter((o) => o.customerId === customerId); },
  addOrder(input: Omit<Order, "id" | "createdAt" | "status">): Order {
    const data = load(); const order: Order = { id: uid(), createdAt: now(), status: "pending", ...input }; data.orders.unshift(order); save(data); return order;
  },
  updateOrderStatus(id: string, status: OrderStatus) {
    const data = load(); data.orders = data.orders.map((o) => (o.id === id ? { ...o, status } : o)); save(data);
  },
  reset() { localStorage.removeItem(KEY); },
};
