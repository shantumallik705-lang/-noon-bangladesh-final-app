const DEFAULT_DATA = {
  products: [
    { id: 101, cat: "গ্রোসারি", name: "মিনিকেট চাল (৫ কেজি)", price: 360 },
    { id: 102, cat: "ভেজিটেবল", name: "তাজা আলু (১ কেজি)", price: 55 },
    { id: 103, cat: "ইলেকট্রিক্যাল", name: "ফাস্ট চার্জার অ্যাডাপ্টার", price: 650 },
    { id: 104, cat: "মেডিকেল", name: "প্যারাসিটামল স্ট্রিপ", price: 30 }
  ],
  orders: []
};

let state = typeof loadAppData === "function" ? loadAppData(DEFAULT_DATA) : DEFAULT_DATA;
let cart = [];
let activeCat = "ALL";

function saveState() {
  if (typeof saveAppData === "function") {
    saveAppData(state);
  }
}

function renderProducts() {
  const listEl = document.getElementById("product-list");
  if (!listEl) return;
  const items = typeof getProductsByCategory === "function"
    ? getProductsByCategory(state.products, activeCat)
    : state.products;

  listEl.innerHTML = items.map(p => `
    <div class="order-item">
      <div><strong>${p.name}</strong> (${p.cat})</div>
      <div>দাম: <strong>৳${p.price}</strong></div>
      <button class="small-btn" onclick="addProductToCart(${p.id})">কার্টে যোগ করুন</button>
    </div>
  `).join("");
}

function renderCart() {
  const cartEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!cartEl) return;

  if (!cart.length) {
    cartEl.innerHTML = '<span class="muted">কার্ট খালি</span>';
    if (totalEl) totalEl.textContent = "0";
    return;
  }

  cartEl.innerHTML = cart.map(item => `
    <div class="order-item">
      <div><strong>${item.name}</strong> — ৳${item.price * item.qty}</div>
      <button class="small-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
      <span>${item.qty}</span>
      <button class="small-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
    </div>
  `).join("");

  if (totalEl && typeof getCartTotal === "function") {
    totalEl.textContent = String(getCartTotal());
  }
}

function renderOrders() {
  const ordersEl = document.getElementById("customer-orders");
  if (!ordersEl) return;

  if (!state.orders.length) {
    ordersEl.innerHTML = '<span class="muted">কোনো অর্ডার নেই</span>';
    return;
  }

  ordersEl.innerHTML = state.orders.map(order => `
    <div class="order-item">
      <div><strong>রিসিট #${order.id}</strong> — <span>${order.status}</span></div>
      <div class="muted">${order.time} | ${order.orderType} | পেমেন্ট: <strong>${order.payment}</strong></div>
      <div><strong>মোট: ৳${order.total}</strong></div>
      <button class="small-btn" onclick="showOrderReceipt('${order.id}')">রিসিট দেখুন</button>
    </div>
  `).join("");
}

renderProducts();
renderCart();
renderOrders();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
