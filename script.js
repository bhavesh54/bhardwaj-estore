const products = [
  { id: 1, name: "USB Rubber Ducky (Demo)", price: 2499 },
  { id: 2, name: "Wi-Fi Adapter (Monitor Mode)", price: 1499 },
  { id: 3, name: "Hardware Security Key", price: 3200 }
];

let cart = [];

const productList = document.getElementById("product-list");
products.forEach(p => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${p.name}</h3>
    <p>₹${p.price}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cart-total").textContent = total;

  const list = document.getElementById("cart-items");
  list.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    list.appendChild(li);
  });
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart khaali hai!");
    return;
  }
  alert("Demo order placed successfully on Bhardwaj's E-Store!");
  cart = [];
  updateCart();
}
