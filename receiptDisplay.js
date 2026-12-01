function showReceiptInContainer(orderId, containerId = "receipt-preview") {
  const targetBox = document.getElementById(containerId);
  if (!targetBox) return;

  const order = state.orders.find(o => o.id === orderId);
  if (!order) {
    targetBox.innerHTML = '<span class="muted">রিসিট পাওয়া যায়নি</span>';
    return;
  }

  if (typeof renderReceiptBox === "function") {
    targetBox.innerHTML = renderReceiptBox(order);
  }
}
