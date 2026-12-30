// Theme: light by default, remembered between visits
if (localStorage.getItem("theme") === "dark-mode") {
  document.body.classList.add("dark-mode");
}

function themeToggle() {
  const dark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", dark ? "dark-mode" : "");
}

// Close the mobile menu after picking a link
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("hamburger-icon").classList.remove("open");
  });
});
