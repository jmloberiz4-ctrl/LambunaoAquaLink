const loginForm = document.getElementById("loginForm");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

togglePassword.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const pass = password.value;

    if (email === "admin@gmail.com" && pass === "admin123") {
        localStorage.setItem("aqualinkLoggedIn", "true");
        message.style.color = "green";
        message.textContent = "Login successful! Opening homepage...";

        setTimeout(function() {
            window.location.href = "home.html";
        }, 800);
    } else {
        message.style.color = "red";
        message.textContent = "Incorrect email or password.";
    }
});