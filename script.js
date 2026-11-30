const fallbackImg = (label) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#1e293b" font-family="Arial" font-size="18" font-weight="bold">${label}</text></svg>`
  );

const products = [
  // Grains & Staples (6)
  {
    id: 1,
    name: "Chakki Atta (5 kg)",
    category: "Grains & Staples",
    desc: "Whole wheat flour for soft rotis.",
    price: 210,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Wheat_flour.jpg/640px-Wheat_flour.jpg"
  },
  {
    id: 2,
    name: "Basmati Rice (5 kg)",
    category: "Grains & Staples",
    desc: "Long-grain aromatic rice for daily meals.",
    price: 540,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Uncooked_white_rice.jpg/640px-Uncooked_white_rice.jpg"
  },
  {
    id: 3,
    name: "Poha / Flattened Rice (1 kg)",
    category: "Grains & Staples",
    desc: "Light and clean poha for quick breakfast.",
    price: 68,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Flattened_rice_%28Poha%29.jpg/640px-Flattened_rice_%28Poha%29.jpg"
  },
  {
    id: 4,
    name: "Sooji / Rava (1 kg)",
    category: "Grains & Staples",
    desc: "Fine semolina for upma, halwa, and cheela.",
    price: 62,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Semolina.jpg/640px-Semolina.jpg"
  },
  {
    id: 5,
    name: "Besan / Gram Flour (1 kg)",
    category: "Grains & Staples",
    desc: "Finely milled chana dal flour.",
    price: 95,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Besan_flour.jpg/640px-Besan_flour.jpg"
  },
  {
    id: 6,
    name: "Rolled Oats (1 kg)",
    category: "Grains & Staples",
    desc: "High-fiber breakfast oats.",
    price: 185,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Rolled_oats.jpg/640px-Rolled_oats.jpg"
  },

  // Pulses & Spices (6)
  {
    id: 7,
    name: "Toor Dal / Arhar (1 kg)",
    category: "Pulses & Spices",
    desc: "Unpolished yellow pigeon peas.",
    price: 155,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Pigeon_peas.jpg/640px-Pigeon_peas.jpg"
  },
  {
    id: 8,
    name: "Moong Dal Split (1 kg)",
    category: "Pulses & Spices",
    desc: "Light and easy-to-digest split moong.",
    price: 140,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Mung_beans.jpg/640px-Mung_beans.jpg"
  },
  {
    id: 9,
    name: "Chana Dal (1 kg)",
    category: "Pulses & Spices",
    desc: "Split Bengal gram for curries and snacks.",
    price: 110,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Chana_dal.jpg/640px-Chana_dal.jpg"
  },
  {
    id: 10,
    name: "Haldi / Turmeric Powder (200 g)",
    category: "Pulses & Spices",
    desc: "Pure ground turmeric with rich color.",
    price: 58,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Turmeric_powder.jpg/640px-Turmeric_powder.jpg"
  },
  {
    id: 11,
    name: "Lal Mirch Powder (200 g)",
    category: "Pulses & Spices",
    desc: "Aromatic red chili powder.",
    price: 75,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Chili_powder.jpg/640px-Chili_powder.jpg"
  },
  {
    id: 12,
    name: "Garam Masala (100 g)",
    category: "Pulses & Spices",
    desc: "Balanced blend of whole spices.",
    price: 82,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Garam_masala.jpg/640px-Garam_masala.jpg"
  },

  // Oils & Beverages (6)
  {
    id: 13,
    name: "Mustard Oil / Kachi Ghani (1 L)",
    category: "Oils & Beverages",
    desc: "Cold-pressed cooking oil.",
    price: 165,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Mustard_oil.jpg/640px-Mustard_oil.jpg"
  },
  {
    id: 14,
    name: "Sunflower Refined Oil (1 L)",
    category: "Oils & Beverages",
    desc: "Light oil for everyday cooking.",
    price: 145,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Sunflower_oil.jpg/640px-Sunflower_oil.jpg"
  },
  {
    id: 15,
    name: "Desi Cow Ghee (500 ml)",
    category: "Oils & Beverages",
    desc: "Granular pure ghee for meals and sweets.",
    price: 340,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Ghee.jpg/640px-Ghee.jpg"
  },
  {
    id: 16,
    name: "Assam Tea Leaves (500 g)",
    category: "Oils & Beverages",
    desc: "Strong and refreshing chai blend.",
    price: 190,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Black_tea_leaves.jpg/640px-Black_tea_leaves.jpg"
  },
  {
    id: 17,
    name: "Instant Coffee Jar (100 g)",
    category: "Oils & Beverages",
    desc: "Rich roasted coffee granules.",
    price: 260,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Roasted_coffee_beans.jpg/640px-Roasted_coffee_beans.jpg"
  },
  {
    id: 18,
    name: "Pure Honey (500 g)",
    category: "Oils & Beverages",
    desc: "Natural unprocessed table honey.",
    price: 215,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Honey_comb_and_honey.jpg/640px-Honey_comb_and_honey.jpg"
  },

  // Snacks & Daily Needs (6)
  {
    id: 19,
    name: "Refined Sugar (1 kg)",
    category: "Snacks & Daily Needs",
    desc: "Clean crystalline white sugar.",
    price: 48,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/White_sugar.jpg/640px-White_sugar.jpg"
  },
  {
    id: 20,
    name: "Iodized Crystal Salt (1 kg)",
    category: "Snacks & Daily Needs",
    desc: "Everyday kitchen salt.",
    price: 24,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Table_salt.jpg/640px-Table_salt.jpg"
  },
  {
    id: 21,
    name: "Roasted Peanuts (500 g)",
    category: "Snacks & Daily Needs",
    desc: "Crunchy snack peanuts.",
    price: 90,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Peanuts_in_shell.jpg/640px-Peanuts_in_shell.jpg"
  },
  {
    id: 22,
    name: "Almonds / Badam (250 g)",
    category: "Snacks & Daily Needs",
    desc: "California almonds for daily snacking.",
    price: 220,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Almonds.jpg/640px-Almonds.jpg"
  },
  {
    id: 23,
    name: "Digestive Biscuits Pack",
    category: "Snacks & Daily Needs",
    desc: "Tea-time wheat biscuits.",
    price: 40,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Biscuits.jpg/640px-Biscuits.jpg"
  },
  {
    id: 24,
    name: "Dishwash Liquid Gel (500 ml)",
    category: "Snacks & Daily Needs",
    desc: "Lemon-scented utensil cleaner.",
    price: 105,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Dish_soap_bottle.jpg/640px-Dish_soap_bottle.jpg"
  }
];

let cart = [];
let selectedCategory = "All";

function renderProducts(items) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  if (items.length === 0) {
    productList.innerHTML = "<p>No matching grocery items found.</p>";
    return;
  }

  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.name;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackImg(p.name.split("(")[0].trim());
    };

    const body = document.createElement("div");
    body.className = "card-body";

    const tag = document.createElement("span");
    tag.className = "cat-tag";
    tag.textContent = p.category;

    const title = document.createElement("h3");
    title.textContent = p.name;

    const desc = document.createElement("p");
    desc.textContent = p.desc;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = `₹${p.price}`;

    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.onclick = () => addToCart(p.id);

    body.append(tag, title, desc, price, btn);
    card.append(img, body);
    productList.appendChild(card);
  });
}

function selectCategory(cat, btnElement) {
  selectedCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  applyFilters();
}

function applyFilters() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const filtered = products.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  renderProducts(filtered);
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = total;
  document.getElementById("checkout-total").textContent = total;

  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    return;
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.textContent = `${item.name} (₹${item.price} × ${item.qty})`;

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";
    minusBtn.onclick = () => changeQty(item.id, -1);

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.style.marginLeft = "5px";
    plusBtn.onclick = () => changeQty(item.id, 1);

    controls.append(minusBtn, plusBtn);
    row.append(info, controls);
    container.appendChild(row);
  });
}

function scrollToCart() {
  document.getElementById("cart-section").scrollIntoView({ behavior: "smooth" });
}

function placeOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    alert("Pehle cart mein koi grocery item add karein!");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const orderId = "BHR-" + Math.floor(100000 + Math.random() * 900000);

  const receipt = document.getElementById("order-receipt");
  receipt.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = `Order Confirmed! (Order ID: ${orderId})`;

  const p1 = document.createElement("p");
  p1.textContent = `Customer: ${name} | Phone: ${phone}`;

  const p2 = document.createElement("p");
  p2.textContent = `Delivery Address: ${address}`;

  const p3 = document.createElement("p");
  p3.textContent = `Payment Method: ${payment} | Paid Amount: ₹${total}`;

  receipt.append(heading, p1, p2, p3);
  receipt.classList.remove("hidden");
  receipt.scrollIntoView({ behavior: "smooth" });

  cart = [];
  updateCart();
  document.getElementById("checkout-form").reset();
}

renderProducts(products);
