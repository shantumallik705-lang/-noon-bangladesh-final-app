function renderRiderOrders() {
  const box = document.getElementById("rider-orders");
  if (!box || !Array.isArray(state.orders)) return;
  if (!state.orders.length) {
    box.innerHTML = "<p>কোনো অর্ডার নেই</p>";
    return;
  }
  box.innerHTML = state.orders.map(o => `<div class="order-item"><strong>#${o.id}</strong> - ${o.status} | ${o.address} <button class="small-btn" onclick="markDelivered('${o.id}')">ডেলিভার সম্পন্ন</button></div>`).join("");
}

function markDelivered(orderId) {
  const target = state.orders.find(o => o.id === orderId);
  if (!target) return;
  target.status = "ডেলিভার সম্পন্ন";
  saveState();
  renderOrders();
  renderRiderOrders();
}
