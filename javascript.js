// Fungsi untuk validasi form kontak
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();  // Mencegah form dikirim jika ada kesalahan

    // Mengambil nilai input
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Validasi nama
    if (name === "") {
        alert("Nama harus diisi!");
        return;
    }

    // Validasi email
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailPattern.test(email)) {
        alert("Email tidak valid!");
        return;
    }

    // Validasi pesan
    if (message === "") {
        alert("Pesan tidak boleh kosong!");
        return;
    }

    // Jika semua validasi lolos
    alert("Terima kasih, pesan Anda telah terkirim!");
    document.getElementById('contactForm').reset();  // Reset form setelah pengiriman sukses
});

// Fungsi untuk efek smooth scroll saat menavigasi antar halaman
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
