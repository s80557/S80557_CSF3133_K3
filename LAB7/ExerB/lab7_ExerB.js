// Get the form fields and progress elements
const fields = document.querySelectorAll("#signupForm input, #signupForm select");
const bar = document.getElementById("progressBar");
const text = document.getElementById("progressText");

// Each field is worth an equal share
const step = 100 / fields.length;

// Count the filled fields and update the bar and the text
function updateProgress() {
  let filled = 0;

  fields.forEach(function (field) {
    // trim so spaces alone do not count as filled
    if (field.value.trim() !== "") {
      filled++;
    }
  });

  const percent = filled * step;

  bar.style.width = percent + "%";  // move the bar
  text.textContent = percent + "%";  // show percentage as text
  text.classList.remove("done");

  // At 100% show the final message
  if (percent === 100) {
    text.textContent = "100% - Ready to submit!";
    text.classList.add("done");
  }
}

// Update whenever the user types, picks an option, or clears a field
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Stop the page reloading on submit and confirm
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for joining KampusFit!");
  this.reset();
  updateProgress(); // reset the bar back to 0%
});

// Set the starting state (0%)
updateProgress();