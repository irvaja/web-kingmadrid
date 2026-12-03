
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Akun login demo
const validUsername = "irva";
const validPassword = "123456";

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (
        username === validUsername &&
        password === validPassword
    ) {

        message.textContent = "Login berhasil! Selamat datang.";
        message.style.color = "#a8ffc0";

        // Menyimpan status login
        sessionStorage.setItem("memberLoggedIn", "true");
        sessionStorage.setItem("memberUsername", username);

        // Masuk ke dashboard
        setTimeout(function() {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        message.textContent = "Username atau password salah!";
        message.style.color = "#ffaaaa";

    }

});
