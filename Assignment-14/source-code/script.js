// Q-14: String Operations
function processStr() {
  let s = document.getElementById("str").value;
  if(!s) return;
  let rev = s.split("").reverse().join("");
  let up = s.toUpperCase();
  let low = s.toLowerCase();
  let len = s.length;
  let o = document.getElementById("out");
  o.innerHTML = `<div class='res'>Length: ${len}</div>
                 <div class='res'>Upper: ${up}</div>
                 <div class='res'>Lower: ${low}</div>
                 <div class='res'>Reverse: ${rev}</div>`;
}
