// Responsive Navbar
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close navbar on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// Dark Mode Toggle
const toggleBtn = document.getElementById('darkModeToggle');
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

function setDarkMode(on) {
    if (on) {
        document.body.classList.add("dark");
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
}

// Initial theme detection
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark" || (!currentTheme && prefersDarkScheme.matches)) {
    setDarkMode(true);
} else {
    setDarkMode(false);
}

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
    setDarkMode(!document.body.classList.contains("dark"));
});