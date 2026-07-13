// Q-1: Digital Glossary
// Displays HTML tags in a table and filters them using a search bar.

// Dataset: list of HTML formatting tags
const tags = [
  { tag: "<b>",        desc: "Makes text bold",                         example: "<b>Hello</b>" },
  { tag: "<i>",        desc: "Makes text italic",                        example: "<i>World</i>" },
  { tag: "<u>",        desc: "Underlines text",                          example: "<u>Underline</u>" },
  { tag: "<strong>",   desc: "Important / bold text",                    example: "<strong>Alert!</strong>" },
  { tag: "<em>",       desc: "Emphasized italic text",                   example: "<em>Emphasis</em>" },
  { tag: "<h1>–<h6>",  desc: "Heading tags (level 1 to 6)",              example: "<h1>Title</h1>" },
  { tag: "<p>",        desc: "Defines a paragraph",                      example: "<p>Paragraph</p>" },
  { tag: "<br>",       desc: "Inserts a line break",                     example: "Line1<br>Line2" },
  { tag: "<hr>",       desc: "Inserts a horizontal rule / divider",      example: "<hr>" },
  { tag: "<small>",    desc: "Displays smaller text",                    example: "<small>Tiny</small>" },
  { tag: "<big>",      desc: "Displays larger text",                     example: "<big>Big</big>" },
  { tag: "<mark>",     desc: "Highlights text",                          example: "<mark>Highlight</mark>" },
  { tag: "<del>",      desc: "Strikethrough (deleted) text",             example: "<del>Deleted</del>" },
  { tag: "<ins>",      desc: "Underlined (inserted) text",               example: "<ins>New</ins>" },
  { tag: "<sub>",      desc: "Subscript text",                           example: "H<sub>2</sub>O" },
  { tag: "<sup>",      desc: "Superscript text",                         example: "x<sup>2</sup>" },
  { tag: "<code>",     desc: "Inline code snippet",                      example: "<code>let x = 5;</code>" },
  { tag: "<pre>",      desc: "Preformatted text (preserves spaces)",     example: "<pre>  code  </pre>" },
  { tag: "<blockquote>",desc: "Block-level quotation",                   example: "<blockquote>Quote</blockquote>" },
  { tag: "<abbr>",     desc: "Abbreviation with tooltip",                example: '<abbr title="HyperText">HTML</abbr>' },
];

// Step 1: Build table rows from data array
function buildTable(data) {
  const tbody = document.getElementById("tableBody");
  const noResult = document.getElementById("noResult");

  // Clear existing rows
  tbody.innerHTML = "";

  if (data.length === 0) {
    noResult.classList.remove("hidden");
    return;
  }

  noResult.classList.add("hidden");

  // Loop through each tag and create a row
  data.forEach(function(item, index) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><span class="tag-badge">${item.tag}</span></td>
      <td>${item.desc}</td>
      <td><span class="example-code">${escapeHTML(item.example)}</span></td>
    `;
    tbody.appendChild(row);
  });
}

// Helper: escape HTML so example code shows as text not rendered
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Step 2: Filter table based on search input
function filterTable() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  // Filter tags array where tag or desc matches the search
  const filtered = tags.filter(function(item) {
    return item.tag.toLowerCase().includes(query) ||
           item.desc.toLowerCase().includes(query);
  });

  buildTable(filtered);
}

// Step 3: Load table on page load
buildTable(tags);
