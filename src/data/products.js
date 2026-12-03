// type → which garment illustration is drawn (see components/GarmentImage.jsx)
// pattern → 'none' | 'stripes' | 'dots' | 'checks'
const make = (id, category, type, name, brand, price, mrp, main, accent, pattern, desc) => ({
  id, category, type, name, brand, price, mrp, colors: [main, accent], pattern, desc,
  sizes: category === 'children' ? ['2-3Y', '4-5Y', '6-7Y', '8-9Y'] : ['S', 'M', 'L', 'XL'],
});

export const CATEGORIES = [
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'children', label: 'Children' },
];

export const products = [
  // ---------- MEN ----------
  make(1, 'men', 'tshirt', 'Classic Crew Tee', 'Nike', 599, 999, '#2B3A67', '#F4A6C0', 'none', 'Soft combed cotton crew-neck tee with a relaxed fit. An everyday essential that goes with everything.'),
  make(2, 'men', 'tshirt', 'Breton Stripe Tee', 'Adidas', 749, 1199, '#F7F3F0', '#B0126B', 'stripes', 'Nautical-inspired stripes on breathable jersey. Easy to dress up or down.'),
  make(3, 'men', 'hoodie', 'Heavyweight Pullover Hoodie', 'Puma', 1599, 2499, '#6B1E4A', '#F4A6C0', 'none', 'Brushed-fleece hoodie with a kangaroo pocket and ribbed cuffs. Warm without feeling bulky.'),
  make(4, 'men', 'jacket', 'Zip Bomber Jacket', 'Nike', 2299, 3499, '#3A3F4B', '#E8408F', 'none', 'Lightweight bomber with a zip front and ribbed hem. Layer it over tees and hoodies.'),
  make(5, 'men', 'pants', 'Straight Leg Chinos', 'Adidas', 1199, 1799, '#C8B79E', '#8A7860', 'none', 'Stretch-cotton chinos cut straight through the leg. Smart enough for work, comfy enough for weekends.'),
  make(6, 'men', 'pants', 'Slim Fit Dark Denim', 'Levis', 1499, 2299, '#2A3555', '#6E7DA8', 'none', 'Dark-wash denim with a hint of stretch and a slim, tapered fit.'),
  make(7, 'men', 'shorts', 'Everyday Cargo Shorts', 'Puma', 849, 1299, '#7B8F6A', '#4F5E43', 'none', 'Knee-length cargo shorts with roomy side pockets. Made for warm days.'),
  make(8, 'men', 'kurta', 'Festive Cotton Kurta', 'FabIndia', 1399, 2199, '#B0126B', '#F9D2E0', 'none', 'Straight-cut kurta in pure cotton with contrast placket piping. Ready for festivals and family functions.'),
  make(9, 'men', 'tshirt', 'Polka Dot Casual Tee', 'Zara', 679, 1099, '#F4A6C0', '#8E0F55', 'dots', 'A playful dotted tee in a soft rose shade. Pairs well with denim.'),
  make(10, 'men', 'hoodie', 'Zip-Up Sport Hoodie', 'Nike', 1799, 2699, '#1F2430', '#E8408F', 'none', 'Quick-dry zip hoodie for the gym, the walk or the commute.'),
  make(11, 'men', 'shorts', 'Quick-Dry Run Shorts', 'Adidas', 699, 999, '#E8408F', '#2A0A1E', 'none', 'Lightweight running shorts with an inner liner and zip pocket.'),
  make(12, 'men', 'jacket', 'Check Overshirt Jacket', 'Levis', 1999, 2999, '#8E3B4F', '#E9C3CF', 'checks', 'Brushed cotton overshirt in a warm check. Wear it open over a tee.'),

  // ---------- WOMEN ----------
  make(13, 'women', 'dress', 'Magenta Wrap Dress', 'Zara', 1899, 2999, '#B0126B', '#F9D2E0', 'none', 'Flowing wrap dress with a flattering V-neck and a swishy hem.'),
  make(14, 'women', 'dress', 'Rose Floral Midi Dress', 'H&M', 1599, 2499, '#F4A6C0', '#B0126B', 'dots', 'Light midi dress with a scattered print. Perfect for brunches and weddings.'),
  make(15, 'women', 'top', 'Satin Camisole Top', 'Zara', 799, 1299, '#E8408F', '#FFF1F5', 'none', 'Smooth satin cami with adjustable straps. Dress it up with trousers or down with jeans.'),
  make(16, 'women', 'top', 'Striped Linen Shirt', 'H&M', 999, 1599, '#FFF1F5', '#B0126B', 'stripes', 'Breezy linen-blend shirt with a boxy cut. Roll the sleeves for an easy look.'),
  make(17, 'women', 'kurta', 'Block Print Kurti', 'FabIndia', 1299, 1999, '#8E0F55', '#F4A6C0', 'dots', 'Cotton kurti with a hand-block inspired print and three-quarter sleeves.'),
  make(18, 'women', 'skirt', 'Pleated Midi Skirt', 'Mango', 1099, 1699, '#D6336C', '#8E0F55', 'none', 'Fluid pleats that move with you. Elastic waistband for all-day comfort.'),
  make(19, 'women', 'skirt', 'Gingham A-Line Skirt', 'H&M', 899, 1399, '#F7DCE6', '#B0126B', 'checks', 'A-line skirt in a pretty pink gingham. Sweet and simple.'),
  make(20, 'women', 'pants', 'High-Waist Wide Leg Trousers', 'Mango', 1499, 2299, '#3B1A2E', '#6B2E50', 'none', 'Tailored wide-leg trousers with a high waist and a long, elegant drop.'),
  make(21, 'women', 'jacket', 'Cropped Denim Jacket', 'Levis', 1999, 2999, '#7C8FB8', '#C3CEE6', 'none', 'Classic cropped trucker jacket with a slightly boxy fit.'),
  make(22, 'women', 'hoodie', 'Oversized Rose Hoodie', 'Puma', 1699, 2599, '#F4A6C0', '#B0126B', 'none', 'Cosy oversized hoodie in soft rose fleece. Instant weekend comfort.'),
  make(23, 'women', 'tshirt', 'Everyday Fitted Tee', 'Nike', 649, 999, '#FFF1F5', '#E8408F', 'none', 'Soft stretch-cotton tee with a fitted cut. Layer it or wear it on its own.'),
  make(24, 'women', 'dress', 'Polka Party Dress', 'Zara', 2199, 3299, '#2A0A1E', '#F4A6C0', 'dots', 'Fit-and-flare dress with a polka print. Made for evenings out.'),

  // ---------- CHILDREN ----------
  make(25, 'children', 'tshirt', 'Rainbow Stripe Kids Tee', 'H&M', 399, 699, '#F4A6C0', '#E8408F', 'stripes', 'Soft, tag-free cotton tee for little explorers. Washes well and stays bright.'),
  make(26, 'children', 'tshirt', 'Cartoon Pals Tee', 'Puma', 449, 749, '#FFE3A3', '#B0126B', 'dots', 'Fun printed tee with a comfy fit for all-day play.'),
  make(27, 'children', 'frock', 'Twirl Party Frock', 'Zara Kids', 999, 1599, '#E8408F', '#FFF1F5', 'dots', 'A full, twirly skirt with a soft lining. Made for birthdays and dancing.'),
  make(28, 'children', 'frock', 'Cotton Summer Frock', 'H&M', 699, 1099, '#FBD3E0', '#B0126B', 'checks', 'Light checked cotton frock that keeps little ones cool.'),
  make(29, 'children', 'hoodie', 'Cosy Zip Hoodie', 'Nike', 899, 1399, '#B0126B', '#F4A6C0', 'none', 'Warm fleece hoodie with a front pocket. Easy to pull on and off.'),
  make(30, 'children', 'shorts', 'Play Day Shorts', 'Adidas', 399, 649, '#6EA8C9', '#2B3A67', 'none', 'Elastic-waist shorts for running, climbing and everything in between.'),
  make(31, 'children', 'pants', 'Stretch Jogger Pants', 'Puma', 599, 949, '#3A3F4B', '#E8408F', 'none', 'Soft joggers with a stretchy waist and cuffed ankles.'),
  make(32, 'children', 'jacket', 'Padded Puffer Jacket', 'H&M', 1299, 1999, '#8E0F55', '#F4A6C0', 'none', 'Light padded jacket for chilly mornings. Water-resistant outer.'),
  make(33, 'children', 'kurta', 'Mini Festive Kurta', 'FabIndia', 799, 1299, '#F9D2E0', '#B0126B', 'none', 'Mini cotton kurta for festive days. Soft on skin, easy to wear.'),
  make(34, 'children', 'skirt', 'Tutu Twirl Skirt', 'Zara Kids', 549, 899, '#F4A6C0', '#B0126B', 'none', 'Layered tulle tutu skirt with a comfy elastic waistband.'),
  make(35, 'children', 'tshirt', 'Polka Dot Play Tee', 'H&M', 379, 599, '#FFF1F5', '#E8408F', 'dots', 'Light cotton tee with a playful dot print.'),
  make(36, 'children', 'dress', 'Pinafore Dress', 'Mango Kids', 849, 1399, '#2B3A67', '#F4A6C0', 'none', 'A classic pinafore that works over tees and shirts.'),
];

export const getProduct = (id) => products.find((p) => p.id === Number(id));
export const formatPrice = (n) => '₹' + Number(n).toLocaleString('en-IN');
export const discountPct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
