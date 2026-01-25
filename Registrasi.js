function register() {
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const msg = document.getElementById("regMsg");

    if (!email || !password) {
        msg.textContent = "Email dan password wajib diisi!";
        msg.style.color = "red";
        return;
    }

    // Ambil data user lama
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Cek email sudah ada
    const exist = users.find(user => user.email === email);
    if (exist) {
        msg.textContent = "Email sudah terdaftar!";
        msg.style.color = "red";
        return;
    }

    // Simpan user baru
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    msg.textContent = "Registrasi berhasil!";
    msg.style.color = "green";
}
