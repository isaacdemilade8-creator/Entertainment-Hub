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

export { loggedInUser };