# Assignment-01: Digital Glossary

## Objective

Create an interactive HTML tag glossary with a real-time search and filter functionality. Users can search through common HTML formatting tags and view their descriptions and usage examples.

## Problem Statement

Users often need a quick reference for HTML tags and their usage. This application provides a user-friendly interface to:
- View a comprehensive list of HTML formatting tags
- Search tags by name or description
- Display relevant examples for each tag
- Understand the purpose of each HTML element

## Technologies Used

- **HTML5**: Semantic markup and table structure
- **CSS3**: Responsive styling and user interface design
- **Vanilla JavaScript (ES6)**: Data management, filtering, and DOM manipulation

## Folder Structure

```
Assignment-01/
├── source-code/
│   ├── index.html          # Main HTML file with page structure
│   ├── style.css           # CSS styling and layout
│   ├── script.js           # JavaScript logic for search and filtering
├── output-screenshots/     # Folder for output screenshots
└── README.md              # This file
```

## Features

- ✅ Display HTML tags in a structured table format
- ✅ Real-time search functionality
- ✅ Filter by tag name or description
- ✅ Display tag examples
- ✅ HTML special characters properly escaped for display
- ✅ Responsive design
- ✅ "No results found" message when search yields no matches

## Files Included

| File | Purpose |
|------|---------|
| `index.html` | Page structure with form inputs and table |
| `style.css` | Visual styling, layout, and responsive design |
| `script.js` | Search logic, filtering, and data management |

## Steps to Run

1. Navigate to the `source-code/` folder
2. Open `index.html` in a web browser
3. Type tag names or keywords in the search box
4. View filtered results in real-time
5. Use the browser's developer tools to inspect elements

## Expected Output

- A page displaying a table with HTML tags (name, description, example)
- Live search that filters tags as you type
- Clear "No matching tags found" message when search returns no results
- Properly escaped HTML code in the example column
- Responsive layout that works on different screen sizes

## Learning Outcomes

After completing this assignment, you should understand:
- How to create interactive table interfaces
- JavaScript array filtering with `.filter()` and `.includes()`
- String manipulation and searching techniques
- HTML special character escaping (`&lt;`, `&gt;`, `&amp;`)
- DOM manipulation (`getElementById`, `appendChild`, `classList`)
- CSS styling for responsive tables
- Event handling with `oninput` event
- Code organization with clear function separation

## Key Functions

- `buildTable(data)` - Creates table rows from an array of tag objects
- `escapeHTML(str)` - Escapes special HTML characters for safe display
- `filterTable()` - Filters tags based on search input

## Notes

- The tag data is defined as a JavaScript array of objects
- Search is case-insensitive
- All 20 common HTML formatting tags are included
- The application uses vanilla JavaScript (no external libraries)

---

**Assignment Type**: Frontend Interactive Application  
**Difficulty Level**: Beginner  
**Time Estimate**: 30-45 minutes
