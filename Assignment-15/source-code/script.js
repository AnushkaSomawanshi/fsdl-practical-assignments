// Q-15: Stopwatch
let timer = null;
let ms = 0, sec = 0, min = 0;
let running = false;

function update() {
  ms++;
  if(ms == 100) { ms = 0; sec++; }
  if(sec == 60) { sec = 0; min++; }
  let sMs = ms < 10 ? "0"+ms : ms;
  let sSec = sec < 10 ? "0"+sec : sec;
  let sMin = min < 10 ? "0"+min : min;
  document.getElementById("display").innerText = sMin + ":" + sSec + ":" + sMs;
}
function start() {
  if(!running) {
    timer = setInterval(update, 10);
    running = true;
  }
}
function stop() {
  clearInterval(timer);
  running = false;
}
function reset() {
  stop();
  ms = 0; sec = 0; min = 0;
  document.getElementById("display").innerText = "00:00:00";
}
