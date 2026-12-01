function togglePreorderSlot() {
  const typeEl = document.getElementById("order-type");
  const slotEl = document.getElementById("preorder-slot");
  if (!typeEl || !slotEl) return;
  const isPreorder = typeEl.value === "Pre-Order";
  slotEl.classList.toggle("hidden", !isPreorder);
  if (!isPreorder) slotEl.value = "";
}
function getDeliveryScheduleLabel() {
  const typeEl = document.getElementById("order-type");
  const slotEl = document.getElementById("preorder-slot");
  const type = typeEl ? typeEl.value : "Instant Delivery (24/7)";
  const slot = slotEl ? slotEl.value.trim() : "";
  return type === "Pre-Order" ? (slot ? `Pre-Order (${slot})` : "Pre-Order") : "Instant Delivery (24/7)";
}
