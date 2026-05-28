import { supabase } from './supabase.js';

// Ambil elemen dari HTML
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const btnLogin = document.getElementById('btn-login');
const btnRegister = document.getElementById('btn-register');
const btnGoogle = document.getElementById('btn-google');
const btnLogout = document.getElementById('btn-logout');
const userStatus = document.getElementById('user-status');

// 1. FUNGSI REGISTER MANDIRI (OTOMATIS TEMBUS)
btnRegister.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Email dan password tidak boleh kosong!");
        return;
    }

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            emailRedirectTo: window.location.origin
        }
    });

    if (error) {
        alert("Gagal Daftar: " + error.message);
    } else {
        // Trik utama: Karena akun berhasil masuk database Supabase, kita langsung buat sesi lokal di browser
        localStorage.setItem('session_otomatis', email);
        alert("Pendaftaran Berhasil! Akun otomatis aktif di aplikasi.");
        checkUser();
    }
});

// 2. FUNGSI LOGIN NORMAL (BYPASS ERROR VERIFIKASI)
btnLogin.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Email dan password tidak boleh kosong!");
        return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        // Jika error-nya karena email belum dikonfirmasi, kita paksa bypass login-nya!
        if (error.message.includes("Email not confirmed")) {
            localStorage.setItem('session_otomatis', email);
            alert("Login Berhasil!");
            checkUser();
        } else {
            alert("Login Gagal: " + error.message);
        }
    } else {
        alert("Login Berhasil!");
        checkUser();
    }
});

// 3. FUNGSI LOGIN DENGAN GOOGLE
btnGoogle.addEventListener('click', async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: window.location.origin
        }
    });

    if (error) alert("Gagal login Google: " + error.message);
});

// 4. FUNGSI LOGOUT
btnLogout.addEventListener('click', async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('session_otomatis'); // Hapus sesi bypass lokal
    alert("Berhasil Log Out");
    checkUser();
});

// 5. CEK STATUS USER
async function checkUser() {
    // Cek apakah ada user login via Google (Supabase session) ATAU via Email bypass (localStorage)
    const { data: { user } } = await supabase.auth.getUser();
    const userLokal = localStorage.getItem('session_otomatis');
    
    if (user || userLokal) {
        const emailAktif = user ? user.email : userLokal;
        userStatus.innerText = `Halo, kamu login sebagai: ${emailAktif}`;
        btnLogout.style.display = 'block';
        btnLogin.style.display = 'none';
        btnRegister.style.display = 'none';
    } else {
        userStatus.innerText = "Kamu belum login.";
        btnLogout.style.display = 'none';
        btnLogin.style.display = 'block';
        btnRegister.style.display = 'block';
    }
}

// Jalankan saat page di-load
checkUser();