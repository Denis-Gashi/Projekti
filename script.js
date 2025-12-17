const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("nav-toggle-open");
  navMenu.classList.toggle("nav-menu-open");
});

const kontakt = document.getElementByID("kontakt");
const phone = document.getElementById("phone");

kontakt.addEventListener("click", function (e) {
  e.preventDefault(); // stop link jump
  phone.style.display = "block";
});

kontakt.addEventListener("click", function (e) {
  e.preventDefault();
  phone.style.display = phone.style.display === "none" ? "block" : "none";
});
