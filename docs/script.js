/* Portfolio interactions: navigation, progressive reveal, and lightweight placeholders. */
document.addEventListener("DOMContentLoaded", () => {
  const assignments = [
    ["01","Digital Glossary","A searchable glossary interface for discovering terms."],["02","Skill Bar Component","A visual component for presenting skill levels."],["03","Pricing Toggle","A pricing interface with an interactive billing switch."],["04","Profile Previewer","A live profile preview built from user input."],["05","Theme Switcher","A page theme control with a polished visual state."],["06","Product Gallery","A product-focused gallery with image browsing."],["07","Responsive Navbar","A navigation component that adapts across screens."],["08","Photo Gallery","A responsive image gallery layout."],["09","Drag and Drop List","An interactive sortable list experience."],["10","FAQ Accordion","An expandable question and answer interface."],["11","Shopping Cart","A cart workflow with product and total management."],["12","Basic Calculator","A functional calculator built with JavaScript."],["13","To-Do List","A task manager for adding and tracking to-dos."],["14","String Operations","JavaScript exercises for practical string handling."],["15","Stopwatch","A timer application with start, stop, and reset controls."],["16","Quiz Application","An interactive quiz with question-based flow."],["17","Product Filtering","A catalog interface with dynamic filtering."],["18","Notes App","A simple application for creating and managing notes."],["19","Resume Webpage","A structured, responsive resume page."],["20","Registration Form","A form experience with input and validation practice."],["21","Weekly Timetable","A clear visual timetable for weekly schedules."],["22","Blog Layout","A content-led blog page layout."],["24","Filterable Image Gallery","A gallery organized with filtering controls."],["25","Bar Chart","Data visualization with a bar chart."],["26","Pie Chart","Data visualization with a pie chart."],["27","Weather Dashboard","A weather-focused dashboard interface."],["28","Student Performance","A presentation of student performance data."],["29","Student Record System","A backend-enabled student record workflow."],["30","Event Registration","An event registration workflow with backend foundations."]
  ];

  const grid = document.querySelector("#assignment-grid");
  grid.innerHTML = assignments.map(([number, title, description]) => `<article class="assignment-card reveal"><span class="assignment-number">ASSIGNMENT ${number}</span><h3>${title}</h3><p>${description}</p><a href="#" data-placeholder-link="Assignment ${number}: ${title}">View Assignment <span aria-hidden="true">&rarr;</span></a></article>`).join("");

  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const backToTop = document.querySelector(".back-to-top");
  const navItems = [...document.querySelectorAll(".nav-links a")];

  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  navItems.forEach((link) => link.addEventListener("click", () => { navLinks.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      menuButton.focus();
    }
  });

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    const label = link.dataset.placeholderLink;
    window.alert(`${label} link placeholder. Update this destination when your details are ready.`);
  }));

  const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const sections = [...document.querySelectorAll("main section[id]")];
  const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) navItems.forEach((link) => { const active = link.getAttribute("href") === `#${entry.target.id}`; link.classList.toggle("active", active); if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); }); }), { rootMargin:"-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  window.addEventListener("scroll", () => { const active = window.scrollY > 30; header.classList.toggle("scrolled", active); backToTop.classList.toggle("visible", window.scrollY > 500); }, { passive:true });
  backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  const typingTarget = document.querySelector("#typing-text");
  const roles = ["Full Stack Developer", "Student Developer", "Problem Solver"];
  let roleIndex = 0, characterIndex = roles[0].length, deleting = false;
  const type = () => { const word = roles[roleIndex]; typingTarget.textContent = word.slice(0, characterIndex); if (!deleting && characterIndex === word.length) { deleting = true; setTimeout(type, 1500); return; } if (deleting && characterIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; } characterIndex += deleting ? -1 : 1; setTimeout(type, deleting ? 42 : 80); };
  setTimeout(type, 1200);
});
