const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Picked by Rider",
  "Delivered",
  "Cancelled"
];

function cancelCustomerOrder(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) {
    alert("অর্ডারটি খুঁজে পাওয়া যায়নি।");
    return;
  }

  if (order.status !== "Pending") {
    alert("শুধুমাত্র Pending অবস্থার অর্ডার বাতিল করা যাবে।");
    return;
  }

  order.status = "Cancelled";
  order.cancelledAt = new Date().toLocaleString("bn-BD");
  saveState();
  renderOrders();
}

function isValidOrderStatus(status) {
  return ORDER_STATUSES.includes(status);
}
