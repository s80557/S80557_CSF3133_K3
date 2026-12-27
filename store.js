// Items in the cart
const cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastMessage = document.getElementById("toastMessage");
const cartToast = new bootstrap.Toast(document.getElementById("cartToast"));

// Redraw the badge, the modal list and the total
function updateCart() {
  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";

    const name = document.createElement("span");
    name.textContent = item.name;
    const price = document.createElement("span");
    price.textContent = "RM " + item.price.toFixed(2);

    li.append(name, price);
    cartItems.appendChild(li);
    total += item.price;
  });

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "list-group-item";
    empty.textContent = "Your cart is empty.";
    cartItems.appendChild(empty);
  }

  cartTotal.textContent = total.toFixed(2);
}

// Add to Cart buttons
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    cart.push({ name: name, price: price });
    updateCart();

    toastMessage.textContent = name + " added to your cart.";
    cartToast.show();
  });
});

// Move the .active class to the clicked navigation link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.forEach(function (other) {
      other.classList.remove("active");
      other.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});

updateCart();