// Q-8 : Photo Gallery
// Adds hover effects and lightbox when a gallery item is clicked.

var items = document.querySelectorAll(".gallery-item");

// Add a click listener to each gallery item
items.forEach(function(item) {
  item.addEventListener("click", function() {
    openLightbox(item);
  });
});

// Open lightbox with the same background as the clicked item
function openLightbox(item) {
  var lightbox = document.getElementById("lightbox");
  var inner    = document.getElementById("lightboxInner");

  // Copy background style
  inner.style.background = item.style.background;

  var label = item.querySelector(".overlay-text").textContent;
  inner.innerHTML = "<p style='font-size:1.1rem; font-weight:bold;'>" + label + "</p><br><p style='font-size:0.82rem; opacity:0.7;'>Click anywhere to close</p>";

  lightbox.classList.add("open");
}

// Close lightbox on click
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}
