// Q-4: Real-Time Profile Previewer
// Instantly reflects form input in a profile card layout.

// Step 1: Run on every input change
function updatePreview() {

  // Get values from form fields
  var name     = document.getElementById("name").value.trim()     || "John Doe";
  var role     = document.getElementById("role").value.trim()     || "Frontend Developer";
  var email    = document.getElementById("email").value.trim()    || "john@example.com";
  var location = document.getElementById("location").value.trim() || "Mumbai, India";
  var bio      = document.getElementById("bio").value.trim()      || "Write something about yourself...";
  var color    = document.getElementById("avatarColor").value;

  // Step 2: Generate initials for avatar (up to 2 letters)
  var words    = name.split(" ");
  var initials = words[0][0].toUpperCase();
  if (words.length > 1) {
    initials += words[words.length - 1][0].toUpperCase();
  }

  // Step 3: Update preview elements
  document.getElementById("previewName").textContent     = name;
  document.getElementById("previewRole").textContent     = role;
  document.getElementById("previewEmail").textContent    = email;
  document.getElementById("previewLocation").textContent = location;
  document.getElementById("previewBio").textContent      = bio;

  var avatar = document.getElementById("previewAvatar");
  avatar.textContent       = initials;
  avatar.style.background  = color;
  avatar.style.boxShadow   = "0 8px 24px " + color + "66";
}

// Step 4: Run once on load to show default values
updatePreview();
