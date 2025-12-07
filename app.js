// ✅ Sign Up
function signup() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Signup successful! Now you can login.");
    window.location.href = "index.html"; // go back to login
  } else {
    alert("Please fill all fields");
  }
}

// ✅ Login
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let savedEmail = localStorage.getItem("userEmail");
  let savedPassword = localStorage.getItem("userPassword");

  if (!savedEmail || !savedPassword) {
    alert("No account found! Please sign up first.");
    window.location.href = "signin.html";
  } else if (email === savedEmail && password === savedPassword) {
    alert("Login successful!");
    localStorage.setItem("isLoggedIn", "true"); // mark logged in
    window.location.href = "home.html"; // go to home
  } else {
    alert("Invalid email or password!");
  }
}

// ✅ Logout
function logout() {
  localStorage.removeItem("isLoggedIn");
  alert("You have logged out.");
  window.location.href = "index.html"; // back to login
}

// ✅ Protect restricted pages
if (
  window.location.pathname.includes("home.html") ||
  window.location.pathname.includes("menu.html") ||
  window.location.pathname.includes("logout.html")
) {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "index.html";
  }
}
