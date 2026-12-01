const APP_ROLES = ["customer", "rider", "admin"];

function switchAppRole(role, activeBtn) {
  if (!APP_ROLES.includes(role)) return;

  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  APP_ROLES.forEach(r => {
    const viewEl = document.getElementById("view-" + r);
    if (viewEl) {
      viewEl.classList.toggle("hidden", r !== role);
    }
  });

  if (role === "rider" && typeof renderRiderOrders === "function") {
    renderRiderOrders();
  } else if (role === "admin" && typeof renderAdminOrders === "function") {
    renderAdminOrders();
  } else if (typeof renderOrders === "function") {
    renderOrders();
  }
}
