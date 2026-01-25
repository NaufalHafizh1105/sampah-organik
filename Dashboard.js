// ===== CEK LOGIN =====
function cekLogin() {
    const isLogin = localStorage("isLogin");

    if (!isLogin) {
        alert("Silakan login terlebih dahulu!");
        window.location.href = "Login.html";
    }
}

// ===== LOGOUT =====
function logout() {
    localStorage.removeItem("isLogin");
    window.location.href = "Login.html";
}

// ===== PANGGIL SAAT HALAMAN DIBUKA =====
window.addEventListener("load", cekLogin);

// ===============================
// FUNGSI DASHBOARD (PUNYA KAMU)
// ===============================
function setHarga() {
    const jenis = document.getElementById("jenis");
    const harga = document.getElementById("harga");
    harga.value = jenis.value;
    hitungTotal();
}

function hitungTotal() {
    const harga = document.getElementById("harga").value;
    const berat = document.getElementById("berat").value;
    document.getElementById("total").value = harga * berat;
}

let no = 1;
function simpanData() {
    const jenis = document.getElementById("jenis").selectedOptions[0].text;
    const harga = document.getElementById("harga").value;
    const berat = document.getElementById("berat").value;
    const total = document.getElementById("total").value;

    if (!jenis || !berat) {
        alert("Data belum lengkap!");
        return;
    }

    const tabel = document.getElementById("tabelData");
    tabel.innerHTML += `
        <tr>
            <td>${no++}</td>
            <td>${jenis}</td>
            <td>${harga}</td>
            <td>${berat}</td>
            <td>${total}</td>
        </tr>
    `;
}
