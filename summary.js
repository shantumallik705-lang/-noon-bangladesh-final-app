function getOrderSummary(orders) {
  const list = Array.isArray(orders) ? orders : [];
  const totalOrders = list.length;
  const totalRevenue = list
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const pendingCount = list.filter(o => o.status === "Pending").length;
  const deliveredCount = list.filter(o => o.status === "Delivered").length;
  const cancelledCount = list.filter(o => o.status === "Cancelled").length;

  return {
    totalOrders,
    totalRevenue,
    pendingCount,
    deliveredCount,
    cancelledCount
  };
}
