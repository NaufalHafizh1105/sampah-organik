function showMsg(text, type) {
    const msg = document.getElementById("loginMsg");
    if (!msg) return;

    msg.textContent = text;
    msg.style.display = "block";
    msg.style.opacity = "1";

    if (type === "success") {
        msg.style.background = "#d4edda";
        msg.style.color = "#155724";
    } else {
        msg.style.background = "#f8d7da";
        msg.style.color = "#721c24";
    }
}

function register() {
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (email === "" || password === "") {
        showMsg("Email dan password wajib diisi!", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const isExist = users.some(user => user.email === email);
    if (isExist) {
        showMsg("Email sudah terdaftar!", "error");
        return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    showMsg("Registrasi berhasil! Silakan login.", "success");
}

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        showMsg("Email dan password wajib diisi!", "error")
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userFound = users.find(
        user => user.email === email && user.password === password
    );

    if (!userFound) {
        showMsg("Email belum terdaftar atau password salah!", "error");
        return;
    }

    localStorage.setItem("isLogin", "true");
    localStorage.setItem("loginUser", email);

    showMsg("Login berhasil! Mengalihkan...", "success");

    setTimeout(() => {
        window.location.href = "Dashboard.html";
    }, 1000);
}

function checkLogin() {
    if (localStorage.getItem("isLogin") !== "true") {
        window.location.href = "Login.html";
    }
}

function logout() {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("loginUser");
    window.location.href = "Login.html";
}

setTimeout(() => {
    const msg = document.getElementById("loginMsg");
    if (msg) {
        msg.style.display = "none";
    }
}, 3000);