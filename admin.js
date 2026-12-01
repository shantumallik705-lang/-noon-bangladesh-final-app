function unlockAdmin() {
  const pin = document.getElementById("admin-pin")?.value || "";
  const panel = document.getElementById("admin-panel");
  if (pin === "2026" && panel) panel.classList.remove("hidden");
}

function addProduct() {
  const cat = document.getElementById("new-cat")?.value || "গ্রোসারি";
  const name = (document.getElementById("new-name")?.value || "").trim();
  const price = Number(document.getElementById("new-price")?.value || 0);
  if (!name || price <= 0 || !Array.isArray(state.products)) return;
  state.products.push({ id: Date.now(), category: cat, name, price });
  saveState();
  renderProducts();
}
