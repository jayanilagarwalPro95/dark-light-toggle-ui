const toggleBar = document.querySelector(".toggle-div");
const container = document.querySelector(".container");
const themeTag = document.querySelector(".nav-toggle").querySelector("h3");

toggleBar.addEventListener("click", () => {
  container.classList.toggle("light");

  if (container.classList.contains("light")) {
    document.documentElement.setAttribute("data-theme", "light");
    themeTag.textContent = "Light Mode";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeTag.textContent = "Dark Mode";
  }
});
