import { container1 } from '../Entertainment hub rating/script.js';


document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("Message").value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = "Please fill out all fields.";
      formMessage.style.color = "red";
      return;
    }

    emailjs.send("vidatech_id", "YOUR_TEMPLATE_ID", {
      from_name: name,
      from_email: email,
      message: message
    })
    .then(() => {
      formMessage.textContent = `Thanks, ${name}! Your message has been sent.`;
      formMessage.style.color = "green";
      contactForm.reset();
    })
    .catch((error) => {
      formMessage.textContent = "Oops! Something went wrong. Try again.";
      formMessage.style.color = "red";
      console.error(error);
    });
  });

  container1

});