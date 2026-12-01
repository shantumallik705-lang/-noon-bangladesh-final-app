function placeOrder() {
  if (!Array.isArray(cart) || !cart.length) return;
  const phone = (document.getElementById("cust-phone")?.value || "").trim();
  const address = (document.getElementById("cust-address")?.value || "").trim();
  const payment = document.getElementById("payment-method")?.value || "bKash";
  const orderType = typeof getDeliveryScheduleLabel === "function" ? getDeliveryScheduleLabel() : "Instant Delivery (24/7)";
  const total = typeof getCartTotal === "function" ? getCartTotal() : 0;
  const order = {
    id: String(Date.now()).slice(-6),
    time: new Date().toLocaleString("bn-BD"),
    phone, address, orderType, payment, total,
    status: "অর্ডার গৃহীত",
    items: cart.map(i => ({ ...i }))
  };
  state.orders.unshift(order);
  cart = [];
  saveState();
  renderCart();
  renderOrders();
  if (typeof showOrderReceipt === "function") showOrderReceipt(order.id);
}
