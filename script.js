const aiImage = (promptText) =>
  `https://image.pollinations.ai/prompt/${encodeURIComponent(
    `clean studio e-commerce product photography of ${promptText}, bright lighting, no text watermark`
  )}?width=400&height=250&nologo=true`;

const products = [
  // Grains & Staples (6)
  { id: 1, name: "Chakki Atta (5 kg)", category: "Grains & Staples", desc: "Whole wheat flour for soft rotis.", price: 210, img: aiImage("chakki atta wheat flour bag") },
  { id: 2, name: "Basmati Rice (5 kg)", category: "Grains & Staples", desc: "Long-grain aromatic rice for daily meals.", price: 540, img: aiImage("basmati rice grains in bowl") },
  { id: 3, name: "Poha / Flattened Rice (1 kg)", category: "Grains & Staples", desc: "Light and clean poha for quick breakfast.", price: 68, img: aiImage("flattened rice poha in bowl") },
  { id: 4, name: "Sooji / Rava (1 kg)", category: "Grains & Staples", desc: "Fine semolina for upma, halwa, and cheela.", price: 62, img: aiImage("semolina sooji rava in bowl") },
  { id: 5, name: "Besan / Gram Flour (1 kg)", category: "Grains & Staples", desc: "Finely milled chana dal flour.", price: 95, img: aiImage("yellow besan gram flour in bowl") },
  { id: 6, name: "Rolled Oats (1 kg)", category: "Grains & Staples", desc: "High-fiber breakfast oats.", price: 185, img: aiImage("rolled oats in wooden bowl") },

  // Pulses & Spices (6)
  { id: 7, name: "Toor Dal / Arhar (1 kg)", category: "Pulses & Spices", desc: "Unpolished yellow pigeon peas.", price: 155, img: aiImage("yellow toor dal lentils in bowl") },
  { id: 8, name: "Moong Dal Split (1 kg)", category: "Pulses & Spices", desc: "Light and easy-to-digest split moong.", price: 140, img: aiImage("yellow split moong dal in bowl") },
  { id: 9, name: "Chana Dal (1 kg)", category: "Pulses & Spices", desc: "Split Bengal gram for curries and snacks.", price: 110, img: aiImage("chana dal split bengal gram in bowl") },
  { id: 10, name: "Haldi / Turmeric Powder (200 g)", category: "Pulses & Spices", desc: "Pure ground turmeric with rich color.", price: 58, img: aiImage("turmeric haldi powder in small bowl") },
  { id: 11, name: "Lal Mirch Powder (200 g)", category: "Pulses & Spices", desc: "Aromatic red chili powder.", price: 75, img: aiImage("red chili powder lal mirch in bowl") },
  { id: 12, name: "Garam Masala (100 g)", category: "Pulses & Spices", desc: "Balanced blend of whole spices.", price: 82, img: aiImage("indian garam masala spice blend in bowl") },

  // Oils & Beverages (6)
  { id: 13, name: "Mustard Oil / Kachi Ghani (1 L)", category: "Oils & Beverages", desc: "Cold-pressed cooking oil.", price: 165, img: aiImage("golden mustard oil bottle") },
  { id: 14, name: "Sunflower Refined Oil (1 L)", category: "Oils & Beverages", desc: "Light oil for everyday cooking.", price: 145, img: aiImage("clear sunflower cooking oil bottle") },
  { id: 15, name: "Desi Cow Ghee (500 ml)", category: "Oils & Beverages", desc: "Granular pure ghee for meals and sweets.", price: 340, img: aiImage("pure desi ghee in glass jar") },
  { id: 16, name: "Assam Tea Leaves (500 g)", category: "Oils & Beverages", desc: "Strong and refreshing chai blend.", price: 190, img: aiImage("black tea leaves in bowl") },
  { id: 17, name: "Instant Coffee Jar (100 g)", category: "Oils & Beverages", desc: "Rich roasted coffee granules.", price: 260, img: aiImage("roasted coffee granules in glass jar") },
  { id: 18, name: "Pure Honey (500 g)", category: "Oils & Beverages", desc: "Natural unprocessed table honey.", price: 215, img: aiImage("golden honey in glass jar") },

  // Snacks & Daily Needs (6)
  { id: 19, name: "Refined Sugar (1 kg)", category: "Snacks & Daily Needs", desc: "Clean crystalline white sugar.", price: 48, img: aiImage("white sugar crystals in bowl") },
  { id: 20, name: "Iodized Crystal Salt (1 kg)", category: "Snacks & Daily Needs", desc: "Everyday kitchen salt.", price: 24, img: aiImage("table salt in ceramic bowl") },
  { id: 21, name: "Roasted Peanuts (500 g)", category: "Snacks & Daily Needs", desc: "Crunchy snack peanuts.", price: 90, img: aiImage("roasted peanuts in bowl") },
  { id: 22, name: "Almonds / Badam (250 g)", category: "Snacks & Daily Needs", desc: "California almonds for daily snacking.", price: 220, img: aiImage("raw almonds badam in bowl") },
  { id: 23, name: "Digestive Biscuits Pack", category: "Snacks & Daily Needs", desc: "Tea-time wheat biscuits.", price: 40, img: aiImage("wheat biscuits on plate") },
  { id: 24, name: "Dishwash Liquid Gel (500 ml)", category: "Snacks & Daily Needs", desc: "Lemon-scented utensil cleaner.", price: 105, img: aiImage("lemon dishwash liquid bottle") }
];
