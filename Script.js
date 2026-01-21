// Tunggu hingga DOM termuat
document.addEventListener("DOMContentLoaded", function() {

    // Data user (contoh)
    const userDB = {
        username: "nasabah",
        password: "123456"
    };

    // Ambil tombol login
    const btnLogin = document.getElementById("btnLogin");

    btnLogin.addEventListener("click", function() {
        const usernameInput = document.getElementById("Email").value.trim();
        const passwordInput = document.getElementById("Password").value.trim();

        // Validasi input kosong
        if(usernameInput === "" || passwordInput === "") {
            alert("Username dan Password tidak boleh kosong!");
            return;
        }

        // Validasi login
        if(usernameInput === userDB.username && passwordInput === userDB.password){
            alert("Login berhasil! Selamat datang, " + usernameInput);
            window.location.href = "dashboard.html"; // arahkan ke dashboard
        } else {
            alert("Username atau password salah. Silakan coba lagi.");
        }
    });

});
