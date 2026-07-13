// Q-16: Quiz
const qs = [
  { q: "What does HTML stand for?", o: ["HyperText Markup", "HighText", "HomeTool"], a: 0 },
  { q: "What is JS used for?", o: ["Styling", "Interactivity", "Structure"], a: 1 }
];
let cur = 0; let score = 0;

function loadQ() {
  if(cur >= qs.length) {
    document.getElementById("quizBox").innerHTML = `<h2>Quiz over! Score: ${score}/${qs.length}</h2>`;
    return;
  }
  let qHtml = `<div class='q-text'>${cur+1}. ${qs[cur].q}</div>`;
  qs[cur].o.forEach((opt, i) => {
    qHtml += `<label class='opt'><input type='radio' name='ans' value='${i}'>${opt}</label>`;
  });
  document.getElementById("qArea").innerHTML = qHtml;
}

function nextQ() {
  let sel = document.querySelector("input[name='ans']:checked");
  if(!sel) { alert("Select an answer"); return; }
  if(parseInt(sel.value) === qs[cur].a) score++;
  cur++;
  loadQ();
}
window.onload = loadQ;
