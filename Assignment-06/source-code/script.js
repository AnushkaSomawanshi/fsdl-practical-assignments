// Q-6 : Product Gallery
// Loads products from a data array and renders cards dynamically.

// Product data array (acts like a local JSON dataset)
var products = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: "Rs. 1,299",
    oldPrice: "Rs. 1,999",
    icon: "H",
    bg: "linear-gradient(135deg, #667eea, #764ba2)",
    badge: "Sale",
    badgeClass: "badge-sale"
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: "Rs. 2,499",
    oldPrice: null,
    icon: "K",
    bg: "linear-gradient(135deg, #4facfe, #00f2fe)",
    badge: "New",
    badgeClass: "badge-new"
  },
  {
    name: "Smart Watch",
    category: "Wearables",
    price: "Rs. 3,999",
    oldPrice: "Rs. 5,499",
    icon: "W",
    bg: "linear-gradient(135deg, #43e97b, #38f9d7)",
    badge: "Hot",
    badgeClass: "badge-hot"
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: "Rs. 899",
    oldPrice: "Rs. 1,299",
    icon: "S",
    bg: "linear-gradient(135deg, #fa709a, #fee140)",
    badge: "Sale",
    badgeClass: "badge-sale"
  },
  {
    name: "Gaming Mouse",
    category: "Accessories",
    price: "Rs. 1,099",
    oldPrice: null,
    icon: "M",
    bg: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    badge: "New",
    badgeClass: "badge-new"
  },
  {
    name: "USB-C Hub",
    category: "Accessories",
    price: "Rs. 599",
    oldPrice: "Rs. 849",
    icon: "U",
    bg: "linear-gradient(135deg, #30cfd0, #330867)",
    badge: "Hot",
    badgeClass: "badge-hot"
  }
];

// Build and render all product cards
function renderProducts() {
  var grid = document.getElementById("productGrid");

  products.forEach(function(product) {
    var card = document.createElement("div");
    card.className = "product-card";

    var oldPriceHTML = product.oldPrice
      ? "<span class='old-price'>" + product.oldPrice + "</span>"
      : "";

    card.innerHTML =
      "<div class='product-img' style='background:" + product.bg + ";'>" +
        "<span style='font-size:3rem;color:#fff;font-weight:bold;'>" + product.icon + "</span>" +
        "<div class='product-badge " + product.badgeClass + "'>" + product.badge + "</div>" +
      "</div>" +
      "<div class='product-body'>" +
        "<div class='product-name'>" + product.name + "</div>" +
        "<div class='product-category'>" + product.category + "</div>" +
        "<div class='product-price'>" + product.price + " " + oldPriceHTML + "</div>" +
        "<button class='buy-btn' onclick='buyNow(\"" + product.name + "\")'>Buy Now</button>" +
      "</div>";

    grid.appendChild(card);
  });
}

// Show toast when Buy Now is clicked
function buyNow(name) {
  var toast = document.getElementById("toast");
  toast.textContent = name + " added to cart!";
  toast.classList.remove("hidden");

  setTimeout(function() {
    toast.classList.add("hidden");
  }, 2500);
}

// Run on load
renderProducts();
