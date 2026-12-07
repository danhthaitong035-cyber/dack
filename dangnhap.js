// Quan ly dang nhap website ca nhan - Tong Danh Thai (233148201149)
const TAI_KHOAN_THAI = "thai";
const MAT_KHAU_THAI = "12345";
const KHOA_PHIEN_THAI = "tdt_indigo_session_2026";

function xuLyDangNhapThai(event) {
    event.preventDefault();
    const userVal = document.getElementById("tdt-user").value.trim();
    const passVal = document.getElementById("tdt-pass").value.trim();
    const errBox = document.getElementById("tdt-error");

    if (userVal === TAI_KHOAN_THAI && passVal === MAT_KHAU_THAI) {
        sessionStorage.setItem(KHOA_PHIEN_THAI, "active");
        window.location.href = "index.html";
    } else {
        errBox.textContent = "Tên đăng nhập hoặc mật khẩu không chính xác! Vui lòng thử lại.";
        errBox.style.display = "block";
    }
}

function kiemTraTruyCapThai() {
    if (sessionStorage.getItem(KHOA_PHIEN_THAI) !== "active") {
        window.location.href = "login.html";
    }
}

function dangXuatThai() {
    sessionStorage.removeItem(KHOA_PHIEN_THAI);
    window.location.href = "login.html";
}
