// Q-12: Basic Calculator
function calculate(op) {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  if(isNaN(n1) || isNaN(n2)) { alert("Enter both numbers"); return; }
  let res = 0;
  if(op === '+') res = n1 + n2;
  else if(op === '-') res = n1 - n2;
  else if(op === '*') res = n1 * n2;
  else if(op === '/') {
    if(n2 === 0) { alert("Div by zero"); return; }
    res = n1 / n2;
  }
  document.getElementById("res").innerText = res;
}
