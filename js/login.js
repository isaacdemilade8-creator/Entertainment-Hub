document.getElementById("signupForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some(user => user.username === username)) {
    alert("Username already exists!");
    return;
  }

  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully!");
  window.location.href = "login.html";
});

document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    user => user.username === username && user.password === password
  );

  if (!validUser) {
    alert("Invalid username or password!");
    return;
  }

  localStorage.setItem("loggedInUser", username);

  alert("Login successful!");
  window.location.href = "index.html";
});

console.log('login script loaded');

const faqs = document.querySelectorAll(".free");
const answers = document.querySelectorAll('.Answer');
const plusButtons = document.querySelectorAll('.plus');
const minusButtons = document.querySelectorAll('.minus');

// Hide all answers and minus icons at first
answers.forEach(ans => ans.classList.add('display'));
minusButtons.forEach(minus => minus.classList.add('display'));

// Loop through each plus button
plusButtons.forEach((plus, i) => {
  plus.addEventListener('click', () => {
    answers[i].classList.remove('display');     // Show the related answer
    plus.classList.add('display');              // Hide the plus
    minusButtons[i].classList.remove('display'); // Show the minus
  });
});

// Loop through each minus button
minusButtons.forEach((minus, i) => {
  minus.addEventListener('click', () => {
    answers[i].classList.add('display');        // Hide the related answer
    minus.classList.add('display');             // Hide the minus
    plusButtons[i].classList.remove('display'); // Show the plus
  });
});

faqs.forEach((faq, i) => {
    faq.addEventListener("click", () => {
    answers[i].classList.remove('display');     // Show the related answer
    plus.classList.add('display');              // Hide the plus
    minusButtons[i].classList.remove('display');
    });
});