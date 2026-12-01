function buildReceiptText(order) {
  const lines = order.items.map(item => `- ${item.name} x ${item.qty} = ৳${item.price * item.qty}`);
  return [
    "Noon Bangladesh (24/7)",
    `Receipt: ${order.id}`,
    `Time: ${order.time}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    `Type: ${order.orderType}`,
    `Payment: ${order.payment}`,
    `Status: ${order.status}`,
    "Items:",
    ...lines,
    `Total: ৳${order.total}`
  ].join("\n");
}

function showOrderReceipt(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) {
    alert("রিসিট পাওয়া যায়নি।");
    return;
  }
  alert(buildReceiptText(order));
}
