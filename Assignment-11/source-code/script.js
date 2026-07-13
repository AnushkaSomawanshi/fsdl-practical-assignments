// Q-11: Shopping Cart
const prices = { laptop: 50000, mouse: 800 };

function updateQty(item, change) {
  let qtyEl = document.getElementById("qty-" + item);
  let qty = parseInt(qtyEl.innerText);
  qty += change;
  if(qty < 0) qty = 0;
  qtyEl.innerText = qty;
  calculateTotal();
}

function calculateTotal() {
  let total = 0;
  let lpQty = parseInt(document.getElementById("qty-laptop").innerText);
  let msQty = parseInt(document.getElementById("qty-mouse").innerText);
  total = (lpQty * prices.laptop) + (msQty * prices.mouse);
  document.getElementById("totalPrice").innerText = total;
}
window.onload = calculateTotal;
