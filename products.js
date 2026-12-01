const STORE_CATEGORIES = ["গ্রোসারি", "ভেজিটেবল", "ইলেকট্রিক্যাল", "মেডিকেল"];

function getProductsByCategory(products, category) {
  if (!Array.isArray(products)) return [];
  if (!category || category === "ALL") return products;
  return products.filter(item => item.cat === category);
}

function searchProductsByName(products, query) {
  const keyword = (query || "").trim().toLowerCase();
  if (!keyword) return products;
  return products.filter(item => item.name.toLowerCase().includes(keyword));
}
