// Q-9: Drag and Drop List
// Allows users to reorder items by dragging.

var dragList  = document.getElementById("dragList");
var dragItems = dragList.querySelectorAll(".drag-item");

var draggingItem = null; // the item currently being dragged

// Step 1: Add drag events to each item
dragItems.forEach(function(item) {
  item.addEventListener("dragstart", function() {
    draggingItem = item;
    // Add dragging style after tiny delay so the drag image shows the normal item
    setTimeout(function() {
      item.classList.add("dragging");
    }, 0);
  });

  item.addEventListener("dragend", function() {
    item.classList.remove("dragging");
    draggingItem = null;

    // Remove drag-over highlight from all items
    dragItems.forEach(function(i) {
      i.classList.remove("drag-over");
    });
  });

  item.addEventListener("dragover", function(e) {
    e.preventDefault(); // needed to allow drop

    if (item !== draggingItem) {
      item.classList.add("drag-over");
    }
  });

  item.addEventListener("dragleave", function() {
    item.classList.remove("drag-over");
  });

  item.addEventListener("drop", function(e) {
    e.preventDefault();
    item.classList.remove("drag-over");

    // Step 2: Reorder - insert dragging item before or after the drop target
    if (item !== draggingItem) {
      var allItems   = Array.from(dragList.querySelectorAll(".drag-item"));
      var dragIndex  = allItems.indexOf(draggingItem);
      var dropIndex  = allItems.indexOf(item);

      if (dragIndex < dropIndex) {
        // Move dragging item AFTER the target
        dragList.insertBefore(draggingItem, item.nextSibling);
      } else {
        // Move dragging item BEFORE the target
        dragList.insertBefore(draggingItem, item);
      }
    }
  });
});
