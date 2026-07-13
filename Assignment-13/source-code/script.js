// Q-13: To-Do List
function addTask() {
  let val = document.getElementById("taskInp").value;
  if(!val.trim()) return;
  let li = document.createElement("li");
  li.innerHTML = val + " <button class='del-btn' onclick='this.parentElement.remove()'>Delete</button>";
  document.getElementById("taskList").appendChild(li);
  document.getElementById("taskInp").value = "";
}
