// script.js/auth.js

// LOGIN;
// const loginForm = document.getElementById("loginForm");
// if (loginForm) {
//   loginForm.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const email = loginForm.querySelector('input[type="email"]').value;
//     const password = loginForm.querySelector('input[type="password"]').value;

//     try {
//       const res = await fetch("https://reqres.in/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       if (res.ok) {
//         alert("Login successful!");
//         window.location.href = "dashboard.html";
//       } else {
//         alert("Invalid credentials");
//       }
//     } catch (err) {
//       alert("Network error");
//     }
//   });
// }//

// // // SIGN UP
// const signupForm = document.getElementById("signupForm");
// if (signupForm) {
//   signupForm.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const inputs = signupForm.querySelectorAll("input");
//     const fullName = inputs[0].value;
//     const email = inputs[1].value;
//     const password = inputs[2].value;
//     const confirmPassword = inputs[3].value;

//     if (password !== confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     try {
//       const res = await fetch("https://reqres.in/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },

//         body: JSON.stringify({
//           email: email,
//           password: password,
//         }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         alert("Account created! Token: " + data.token);
//         window.location.href = "login.html";
//       } else {
//         alert("Sign up failed: " + (data.error || "Unknown error"));
//         console.error("Sign up error:", data);
//       }
//     } catch (err) {
//       alert("Network error: " + err.message);
//       console.error(err);
//     }
//   });
// }
// === Handle Signup ===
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

    // Save credentials to localStorage
    const user = { fullName, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully! You can now login.");
    window.location.href = "login.html";
  });
}

// === Handle Login ===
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

// === Handle Forgot Password ===
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
if (forgotPasswordForm) {
  forgotPasswordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Password reset link sent to your email!");
  });
}
