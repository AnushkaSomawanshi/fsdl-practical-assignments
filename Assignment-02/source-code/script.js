// Q-2: Skill Bar Component
// Accepts skill name and percentage, renders animated progress bars.

// Color palette for bars (cycles through)
var colors = [
  "linear-gradient(90deg, #38bdf8, #818cf8)",
  "linear-gradient(90deg, #f472b6, #fb923c)",
  "linear-gradient(90deg, #4ade80, #22d3ee)",
  "linear-gradient(90deg, #a78bfa, #f472b6)",
  "linear-gradient(90deg, #fbbf24, #f87171)",
  "linear-gradient(90deg, #34d399, #60a5fa)",
];

var colorIndex = 0; // tracks which color to use next

// Step 1: Add a skill bar
function addSkill() {
  var nameInput    = document.getElementById("skillName");
  var percentInput = document.getElementById("skillPercent");

  var name    = nameInput.value.trim();
  var percent = parseInt(percentInput.value);

  // Simple validation
  if (!name) {
    alert("Please enter a skill name.");
    return;
  }
  if (isNaN(percent) || percent < 1 || percent > 100) {
    alert("Please enter a percentage between 1 and 100.");
    return;
  }

  // Pick color
  var color = colors[colorIndex % colors.length];
  colorIndex++;

  // Step 2: Create skill item element
  var item = document.createElement("div");
  item.className = "skill-item";

  item.innerHTML = `
    <div class="skill-header">
      <span class="skill-name">${name}</span>
      <span class="skill-pct">${percent}%</span>
    </div>
    <div class="bar-bg">
      <div class="bar-fill" id="bar-${colorIndex}" style="width: 0%; background: ${color};"></div>
    </div>
  `;

  document.getElementById("skillList").appendChild(item);

  // Step 3: Animate bar fill after short delay
  setTimeout(function() {
    document.getElementById("bar-" + colorIndex).style.width = percent + "%";
  }, 100);

  // Clear inputs
  nameInput.value    = "";
  percentInput.value = "";
  nameInput.focus();
}

// Step 4: Clear all skill bars
function clearAll() {
  document.getElementById("skillList").innerHTML = "";
  colorIndex = 0;
}

// Allow pressing Enter to add skill
document.getElementById("skillPercent").addEventListener("keydown", function(e) {
  if (e.key === "Enter") addSkill();
});
