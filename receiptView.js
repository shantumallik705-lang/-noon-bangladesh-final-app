function renderReceiptBox(order) {
  if (!order) return "";
  const rows = order.items
    .map(item => `<li>${item.name} × ${item.qty} — ৳${item.price * item.qty}</li>`)
    .join("");

  return `
    <div class="receipt-box">
      <div><strong>Noon Bangladesh — রিসিট #${order.id}</strong></div>
      <div>সময়: ${order.time}</div>
      <div>ফোন: ${order.phone}</div>
      <div>ঠিকানা: ${order.address}</div>
      <div>ধরন: ${order.orderType} | পেমেন্ট: <strong>${order.payment}</strong></div>
      <div>স্ট্যাটাস: <strong>${order.status}</strong></div>
      <ul>${rows}</ul>
      <div><strong>মোট: ৳${order.total}</strong></div>
    </div>
  `;
}
