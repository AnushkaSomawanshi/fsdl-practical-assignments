// Q-3: Pricing Toggle
// Switches between Monthly and Yearly plans and updates prices dynamically.

// Pricing data: monthly prices
var prices = {
  monthly: {
    starter:    299,
    pro:        699,
    enterprise: 1499
  },
  yearly: {
    starter:    2868,   // 299 * 12 * 0.8 = 20% off
    pro:        6710,   // 699 * 12 * 0.8
    enterprise: 14390   // 1499 * 12 * 0.8
  }
};

// Track current plan
var isYearly = false;

// Step 1: Toggle plan when switch is clicked
function togglePlan() {
  isYearly = !isYearly; // flip boolean

  var knob        = document.getElementById("knob");
  var monthLabel  = document.getElementById("monthLabel");
  var yearLabel   = document.getElementById("yearLabel");
  var saveBadge   = document.getElementById("saveBadge");

  if (isYearly) {
    // Switch to yearly
    knob.classList.add("yearly");
    monthLabel.classList.remove("active");
    yearLabel.classList.add("active");
    saveBadge.style.display = "inline-block";
    updatePrices("yearly", "/yr");
  } else {
    // Switch to monthly
    knob.classList.remove("yearly");
    yearLabel.classList.remove("active");
    monthLabel.classList.add("active");
    saveBadge.style.display = "none";
    updatePrices("monthly", "/mo");
  }
}

// Step 2: Update all price displays
function updatePrices(plan, period) {
  document.getElementById("starterPrice").textContent    = prices[plan].starter;
  document.getElementById("proPrice").textContent        = prices[plan].pro;
  document.getElementById("enterprisePrice").textContent = prices[plan].enterprise;

  document.getElementById("starterPeriod").textContent    = period;
  document.getElementById("proPeriod").textContent        = period;
  document.getElementById("enterprisePeriod").textContent = period;
}
