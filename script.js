// Personal details

const PERSONAL = {

  name: "Your Name",

  gmail: "your.email@gmail.com",

  github: "https://github.com/your-github"

};

// Set name and initials

document.getElementById("name").textContent = PERSONAL.name;

document.getElementById("nameFoot").textContent = PERSONAL.name;

const initials = PERSONAL.name

  .split(" ")

  .map(p => p[0]?.toUpperCase())

  .join("")

  .slice(0, 2);

document.getElementById("avatar").textContent = initials || "U";

// Set links

document.getElementById("gmailLink").href = `mailto:${PERSONAL.gmail}`;

document.getElementById("gmailLink").title = PERSONAL.gmail;

document.getElementById("githubLink").href = PERSONAL.github;

// Set year

document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle

const root = document.body;

const toggleBtn = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") root.classList.add("light");

toggleBtn.addEventListener("click", () => {

  root.classList.toggle("light");

  localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");

});