const products = [
  { id: 1, name: "Sparkling Cola", category: "drinks", price: 40, unit: "per bottle", emoji: "🥤", description: "Chilled cola, perfect for meetings and parties.", bg: "#f6dfd2" },
  { id: 2, name: "Fresh Lemon Soda", category: "drinks", price: 35, unit: "per bottle", emoji: "🍋", description: "Bright, fizzy lemon refreshment served ice cold.", bg: "#eef0bd" },
  { id: 3, name: "Chocolate Cookie Pack", category: "snacks", price: 60, unit: "pack of 6", emoji: "🍪", description: "Crunchy chocolate cookies for every table.", bg: "#ead9ca" },
  { id: 4, name: "Masala Chips", category: "snacks", price: 30, unit: "per pack", emoji: "🥨", description: "A bold, crispy snack with a classic masala flavour.", bg: "#f3cfaa" },
  { id: 5, name: "Mixed Fruit Juice", category: "drinks", price: 45, unit: "per bottle", emoji: "🧃", description: "A fruity blend for a fresh and healthy break.", bg: "#f2d9b8" },
  { id: 6, name: "Salted Nuts", category: "snacks", price: 80, unit: "250g pack", emoji: "🥜", description: "Premium roasted nuts, lightly salted and crunchy.", bg: "#dddac1" }
];

const grid = document.getElementById("productGrid");
const drawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
let cart = {};

function renderProducts(filter = "all") {
  const visible = filter === "all" ? products : products.filter((item) => item.category === filter);
  grid.innerHTML = visible.map((item) => `
    <article class="product-card">
      <div class="product-image" style="--product-bg:${item.bg}" aria-hidden="true">${item.emoji}</div>
      <div class="product-info">
        <div class="product-meta">
          <h3>${item.name}</h3>
          <strong>₹${item.price}</strong>
        </div>
        <p>${item.description}</p>
        <button class="add-button" type="button" data-id="${item.id}">Add to order · ${item.unit}</button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  cartCount.textContent = count;

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your order is empty.</p>';
    cartTotal.textContent = "₹0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const item = products.find((product) => product.id === Number(id));
    total += item.price * quantity;
    return `
      <div class="cart-item">
        <div class="cart-emoji">${item.emoji}</div>
        <div class="cart-item-name"><strong>${item.name}</strong><span>₹${item.price} × ${quantity}</span></div>
        <div class="quantity">
          <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${quantity}</span>
          <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join("");
  cartTotal.textContent = `₹${total}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const id = button.dataset.id;
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  showToast("Added to your order");
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.getElementById("cartButton").addEventListener("click", () => {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
});
document.getElementById("closeCart").addEventListener("click", () => {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
});
drawer.addEventListener("click", (event) => {
  if (event.target === drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
});
cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  cart[id] += button.dataset.action === "increase" ? 1 : -1;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!Object.keys(cart).length) {
    showToast("Add an item first");
    return;
  }
  showToast("Order request ready — add your phone number to receive calls");
});

renderProducts();
renderCart();
