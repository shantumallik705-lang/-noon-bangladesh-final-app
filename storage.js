const STORAGE_KEY = "noon_bd_app_v1";

function loadAppData(fallbackData) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackData;
    return JSON.parse(raw);
  } catch (err) {
    return fallbackData;
  }
}

function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    alert("স্টোরেজে ডাটা সেভ করা যায়নি।");
  }
}
