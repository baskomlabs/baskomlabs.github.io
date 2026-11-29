import { Link } from 'react-router-dom';

// Halaman bantuan yang dibuka dari menu "Bantuan" di aplikasi Copro (Android & PWA).
function CoproHelp() {
  return (
    <section className="active-view">
      <div className="glass-card document-card">
        <div className="card-header">
          <h2>Bantuan Copro</h2>
          <Link to="/" className="close-btn btn-secondary">Kembali ke Beranda</Link>
        </div>
        <div className="document-content">
          <p className="meta">Copro: pre-order kopi kantor, ambil di titik ambil · <Link to="/privacy-policy-copro">Kebijakan privasi</Link></p>

          <h3>Memesan</h3>
          <ul>
            <li>Pesan untuk hari kerja berikutnya paling lambat pukul <strong>21.00</strong>. Kuota harian terbatas; bila habis, aplikasi menampilkan tanggal terdekat yang masih tersedia.</li>
            <li>Ambil pesanan di titik ambil yang dipilih (saat ini <strong>Pantry lantai 18</strong>), lalu tekan <strong>Sudah saya terima</strong>.</li>
          </ul>

          <h3>Membayar dengan QRIS</h3>
          <ul>
            <li>Pindai QRIS atas nama <strong>COPRO COFFEE</strong> dari m-banking atau e-wallet apa pun. Pastikan nominalnya sama persis.</li>
            <li>Setelah membayar, kembali ke aplikasi. Status dicek otomatis selama satu menit. Bila belum berubah, tekan <strong>Cek status</strong>.</li>
            <li>QRIS yang lewat batas waktu dibatalkan otomatis. Bila saldo sudah terpotong tetapi pesanan batal, hubungi kami dengan kode pesanan; pembayaran yang masuk terlambat tetap tercatat.</li>
          </ul>

          <h3>Masuk dan akun</h3>
          <ul>
            <li>Masuk dengan email. Kode 6 digit dikirim dari <strong>copro@baskom.fun</strong>; bila tidak ada di kotak masuk, cek folder Promosi atau Spam.</li>
            <li>Hapus akun: <strong>Profil &gt; Akun &gt; Hapus akun</strong>, lalu konfirmasi dengan kode dari email.</li>
          </ul>

          <h3>Kartu stempel</h3>
          <p>Setiap pesanan yang selesai menambah stempel. Kumpulkan sampai penuh untuk mendapat kopi gratis.</p>

          <h3>Masih butuh bantuan?</h3>
          <div className="alert-box">
            Email <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a> dengan menyebutkan kode pesanan (bila ada) dan email akun Copro kamu. Kamu juga bisa langsung bertanya ke kasir di titik ambil.
          </div>
        </div>
      </div>
    </section>
  );
}

export default CoproHelp;
