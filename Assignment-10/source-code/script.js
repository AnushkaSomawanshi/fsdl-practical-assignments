// Q-10: FAQ Accordion
// Expands and collapses FAQ answers on question click.

// Step 1: Toggle function - opens clicked item and closes others
function toggleFAQ(questionEl) {
  // Get the parent faq-item of the clicked question
  var faqItem = questionEl.parentElement;

  // Check if it's already open
  var isOpen = faqItem.classList.contains("open");

  // Step 2: Close ALL items first
  var allItems = document.querySelectorAll(".faq-item");
  allItems.forEach(function(item) {
    item.classList.remove("open");
  });

  // Step 3: If it was NOT already open, open it now
  if (!isOpen) {
    faqItem.classList.add("open");
  }
}
