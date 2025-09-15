// script.js
// script.js
const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnlogin-popup');
const registerForm = document.getElementById('registerForm');

registerLink.addEventListener('click', () => {
    wrapper.classList.add('active');
});

loginLink.addEventListener('click', () => {
    wrapper.classList.remove('active');
});

btnPopup.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
});

registerForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const username = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;

    // Simpan data akun ke file eksternal
    saveAccountData(username, email, password);

    // Setelah berhasil mendaftar, langsung login
    wrapper.classList.remove('active');
});

function saveAccountData(username, email, password) {
    // Simpan data ke file eksternal (data.txt)
    const data = `Username: ${username}, Email: ${email}, Password: ${password}\n`;
    const blob = new Blob([data], { type: 'text/plain' });

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.txt';
    a.click();
}
loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;

    // Ambil data akun dari localStorage
    const storedData = getStoredAccountData();

    // Verifikasi email dan password
    const isValid = verifyAccount(email, password, storedData);

    if (isValid) {
        // Jika email dan password valid, redirect ke halaman lain (misalnya index.html)
        window.location.href = 'index.html';
    } else {
        alert('Login gagal. Email atau password salah.');
    }
});

function saveAccountData(username, email, password) {
    // Ambil data akun yang sudah ada dari localStorage
    const storedData = getStoredAccountData();

    // Tambahkan data baru
    storedData.push({ username, email, password });

    // Simpan data ke localStorage
    localStorage.setItem('accountData', JSON.stringify(storedData));
}

function getStoredAccountData() {
    // Ambil data akun dari localStorage
    const storedData = localStorage.getItem('accountData');

    // Jika data belum ada, kembalikan array kosong
    return storedData ? JSON.parse(storedData) : [];
}

function verifyAccount(email, password, storedData) {
    const isAdmin = email === 'admin@binus.ac.id' && password === '123';

    if (isAdmin) {
        // Jika 'admin', izinkan akses ke halaman lain
        return true;
    }

    const isValidAccount = storedData.some(account => account.email === email && account.password === password);
    return isValidAccount;
}

