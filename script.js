// Toggle menu untuk mobile
function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    navLinks.classList.toggle('active');
}

// Tutup menu mobile ketika link diklik (opsional)
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.getElementById('nav-links');
    const links = navLinks.querySelectorAll('a');
    
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});

// Fungsi untuk handle tombol beli (halaman produk)
document.addEventListener('DOMContentLoaded', function() {
    const beliButtons = document.querySelectorAll('.btn-beli');
    
    beliButtons.forEach(button => {
        button.addEventListener('click', function() {
            const produk = this.getAttribute('data-produk');
            const harga = this.getAttribute('data-harga');
            
            // Tampilkan alert
            alert(`Produk "${produk}" ditambahkan ke pesanan`);
            
            // Redirect ke WhatsApp
            const nomorWA = '6285695683101'; // Ganti dengan nomor WA Anda (gunakan kode negara tanpa +, contoh: 6281234567890)
            const pesan = `Halo Omamay-store, saya ingin memesan produk:%0A%0ANama Produk: ${produk}%0AHarga: Rp ${parseInt(harga).toLocaleString('id-ID')}%0A%0AMohon info lebih lanjut.`;
            
            window.location.href = `https://wa.me/${nomorWA}?text=${pesan}`;
        });
    });
});

// Fungsi untuk handle form kontak
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah reload halaman
            
            // Ambil data form
            const nama = document.getElementById('nama').value.trim();
            const email = document.getElementById('email').value.trim();
            const pesan = document.getElementById('pesan').value.trim();
            
            // Validasi sederhana
            if (!nama || !email || !pesan) {
                alert('Mohon isi semua field!');
                return;
            }
            
            // Email tujuan
            const emailTujuan = 'nurohmah336@gmail.com'; // Ganti dengan email tujuan Anda
            
            // Subject
            const subject = 'Pesan dari Website Omamay-store';
            
            // Body email (format sesuai permintaan)
            const body = `Nama: ${nama}%0AEmail: ${email}%0A%0APesan:%0A${pesan}`;
            
            // Buat mailto link
            const mailtoLink = `mailto:${emailTujuan}?subject=${encodeURIComponent(subject)}&body=${body}`;
            
            // Buka aplikasi email default
            window.location.href = mailtoLink;
            
            // Optional: reset form
            contactForm.reset();
        });
    }
});