// script.js/auth.js


// Signup 
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = signupForm.querySelectorAll("input");
    const fullName = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value.trim();
    const confirmPassword = inputs[3].value.trim();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    //  localStorage
    const user = { fullName, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully! You can now login.");
    window.location.href = "login.html";
  });
}

// Login 
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm
      .querySelector('input[type="password"]')
      .value.trim();

    // Get saved user from localStorage
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid credentials. Please sign up first or check your details.");
    }
  });
}

//  Forgot Password 
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
if (forgotPasswordForm) {
  forgotPasswordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Password reset link sent to your email!");
  });
}
