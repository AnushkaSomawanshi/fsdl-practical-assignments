// Q-5 : Theme Switcher
// Toggles dark/light mode and saves choice in localStorage.

// Step 1: On page load, check if a theme was already saved
var savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// Step 2: Called when user clicks the toggle switch
function toggleTheme() {
  var currentTheme = document.body.classList.contains("dark") ? "dark" : "light";

  // Flip the theme
  var newTheme = (currentTheme === "light") ? "dark" : "light";

  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
}

// Step 3: Apply the given theme to the page
function applyTheme(theme) {
  var body   = document.body;
  var knob   = document.getElementById("knob");
  var status = document.getElementById("themeStatus");

  // Remove both classes first, then add the right one
  body.classList.remove("light", "dark");
  body.classList.add(theme);

  if (theme === "dark") {
    knob.classList.add("moved");
    status.textContent = "Dark Mode";
  } else {
    knob.classList.remove("moved");
    status.textContent = "Light Mode";
  }
}
