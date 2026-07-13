// Q-7: Responsive Navigation Bar
// Hamburger menu + dropdown toggle logic.

// Step 1: Toggle mobile menu (hamburger)
function toggleMenu() {
  var navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("open");
}

// Step 2: Toggle dropdown menu
function toggleDropdown() {
  var dropdown = document.getElementById("dropdownMenu");
  dropdown.classList.toggle("open");
}

// Step 3: Close menu if user clicks outside
document.addEventListener("click", function(event) {
  var nav       = document.getElementById("navLinks");
  var hamburger = document.getElementById("hamburger");
  var dropdown  = document.getElementById("dropdownMenu");

  // Close mobile menu if click was outside nav
  if (!nav.contains(event.target) && !hamburger.contains(event.target)) {
    nav.classList.remove("open");
    dropdown.classList.remove("open");
  }
});

// Step 4: Highlight active nav link on click
var navItems = document.querySelectorAll(".nav-links > li > a");

navItems.forEach(function(link) {
  link.addEventListener("click", function() {
    navItems.forEach(function(l) { l.style.color = ""; });
    this.style.color = "#818cf8";
  });
});

// Step 5: Navbar scroll shadow
window.addEventListener("scroll", function() {
  var navbar = document.querySelector(".navbar");
  if (window.scrollY > 10) {
    navbar.style.boxShadow = "0 8px 32px rgba(0,0,0,0.5)";
  } else {
    navbar.style.boxShadow = "0 4px 24px rgba(0,0,0,0.4)";
  }
});
