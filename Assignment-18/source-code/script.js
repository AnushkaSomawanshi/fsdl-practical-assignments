// Q-18: Notes App
function loadNotes() {
  let notes = JSON.parse(localStorage.getItem("notes") || "[]");
  let html = "";
  notes.forEach((n, i) => {
    html += `<div class='note'>${n} <button class='del' onclick='delNote(${i})'>X</button></div>`;
  });
  document.getElementById("notesList").innerHTML = html;
}
function addNote() {
  let v = document.getElementById("noteInp").value;
  if(!v.trim()) return;
  let notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notes.push(v);
  localStorage.setItem("notes", JSON.stringify(notes));
  document.getElementById("noteInp").value = "";
  loadNotes();
}
function delNote(idx) {
  let notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notes.splice(idx, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}
window.onload = loadNotes;
