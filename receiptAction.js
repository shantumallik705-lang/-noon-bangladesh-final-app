function copyReceiptText(order) {
  if (typeof buildReceiptText !== "function") {
    alert("রিসিট ফরম্যাট পাওয়া যায়নি।");
    return;
  }
  const text = buildReceiptText(order);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => alert("রিসিট কপি করা হয়েছে।"))
      .catch(() => alert(text));
  } else {
    alert(text);
  }
}

function printReceiptWindow() {
  if (typeof window.print === "function") {
    window.print();
  }
}
