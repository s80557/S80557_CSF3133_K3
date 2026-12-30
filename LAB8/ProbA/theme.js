// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile menu after tapping a link or the offer button
const menu = document.getElementById("menu");
menu.querySelectorAll(".nav-link, .btn").forEach(function (item) {
  item.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Highlight the nav link of the section on screen
const links = document.querySelectorAll(".navbar .nav-link");
function highlightLink() {
  let current = "home";
  ["about", "rooms", "contact"].forEach(function (id) {
    if (document.getElementById(id).getBoundingClientRect().top <= 150) {
      current = id;
    }
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    current = "contact";
  }
  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", highlightLink);

// "Book" button pre-selects the room
document.querySelectorAll(".book-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("room").value = button.dataset.room;
  });
});

// Form validation
const form = document.getElementById("booking");
const success = document.getElementById("success");
const date = document.getElementById("date");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
date.min = today.toISOString().split("T")[0];

form.addEventListener("submit", function (event) {
  event.preventDefault();
  success.classList.add("d-none");
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }
  form.reset();
  form.classList.remove("was-validated");
  success.classList.remove("d-none");
  success.scrollIntoView({ block: "center" });
});

