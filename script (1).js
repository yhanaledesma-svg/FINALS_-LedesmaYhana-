// Alert when profile picture is clicked
function showAlert() {
  alert("You clicked my profile picture!");
}

// Form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      event.preventDefault();
      alert("All fields are required!");
      return;
    }
    if (!email.includes("@")) {
      event.preventDefault();
      alert("Please enter a valid email address.");
      return;
    }

    // Allow the form to submit to the Formspree endpoint
    alert("Form submitted successfully! You will be redirected to send the message.");
  });
}
