// Q-17: Product Filtering
const prods = [
  {n: "iPhone 13", c: "mobile"}, {n: "Macbook Air", c: "laptop"},
  {n: "Galaxy S21", c: "mobile"}, {n: "Dell XPS", c: "laptop"}
];
function filter(cat) {
  let html = "";
  prods.forEach(p => {
    if(cat === 'all' || p.c === cat)
      html += `<div class='card'>${p.n} (${p.c})</div>`;
  });
  document.getElementById("items").innerHTML = html;
}
window.onload = () => filter('all');
