import { Link } from 'react-router-dom';

function TermsOfService({ app }) {
  if (app === 'Padifall') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Terms of Service - Padifall</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 25, 2026 · App ID id.baskom.padifall · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p>These terms apply when you play Padifall, a game made by Baskom. By playing, you agree to them. If you do not agree, please do not use the game.</p>
            <h3>Using the game</h3>
            <p>Padifall is for players aged 13 and over. You may play it for personal, non-commercial use. Please do not copy, resell, or modify the game, or use tools that fake purchases, videos, or achievements.</p>
            <h3>Your progress</h3>
            <p>Progress is stored on your phone and, if you are signed in, in your Google Play Games account. We cannot restore progress that was deleted or that was never saved to Google Play Games.</p>
            <h3>Reward videos</h3>
            <p>Videos are optional. A reward is given once the video provider confirms that the video was watched. Videos may not be available in every country or at every moment.</p>
            <h3>Farmer Card</h3>
            <p>The Farmer Card is a one-time purchase, not a subscription. It gives you help without watching a video, with the same limits per round. Google Play processes the payment and shows the price in your currency before you pay. You can restore the purchase in Settings when you use the same Google account.</p>
            <h3>Refunds</h3>
            <p>Refunds follow the <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play refund policy</a>. If something is wrong with your purchase, email <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a> and we will help. These terms do not limit the rights you have under the consumer law of your country.</p>
            <h3>Availability</h3>
            <p>We work to keep the game running well, but we cannot promise that it is always free of errors or that every feature will stay the same. We may update the game to fix problems, balance it, or meet Google Play rules.</p>
            <h3>Liability</h3>
            <p>As far as the law allows, Baskom is not liable for indirect losses that come from using the game, such as lost progress on a damaged phone.</p>
            <h3>Changes and contact</h3>
            <p>If these terms change, we update the text and date on this page. Questions can be sent to <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Ketentuan Layanan Padifall (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku mulai 25 Desember 2026</p>
            <p>Ketentuan ini berlaku saat kamu memainkan Padifall, game buatan Baskom. Dengan bermain, kamu menyetujuinya. Kalau tidak setuju, mohon tidak memakai game ini.</p>
            <h3>Memakai game</h3>
            <p>Padifall untuk pemain berusia 13 tahun ke atas. Kamu boleh memainkannya untuk keperluan pribadi dan bukan komersial. Mohon tidak menyalin, menjual ulang, atau mengubah game, dan tidak memakai alat yang memalsukan pembelian, video, atau achievement.</p>
            <h3>Progresmu</h3>
            <p>Progres disimpan di HP dan, kalau kamu masuk, di akun Google Play Games. Kami tidak bisa mengembalikan progres yang sudah dihapus atau yang tidak pernah tersimpan di Google Play Games.</p>
            <h3>Video hadiah</h3>
            <p>Video selalu pilihanmu. Hadiah diberikan setelah penyedia video memastikan videonya ditonton. Video bisa tidak tersedia di negara atau waktu tertentu.</p>
            <h3>Kartu Petani</h3>
            <p>Kartu Petani adalah pembelian satu kali, bukan langganan. Kartu ini memberi bantuan tanpa menonton video, dengan batas per ronde yang sama. Google Play memproses pembayaran dan menampilkan harganya dalam mata uangmu sebelum kamu membayar. Pembelian bisa dipulihkan di Setelan selama memakai akun Google yang sama.</p>
            <h3>Pengembalian dana</h3>
            <p>Pengembalian dana mengikuti <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">kebijakan Google Play</a>. Kalau ada masalah dengan pembelianmu, kirim email ke <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a> dan kami bantu. Ketentuan ini tidak mengurangi hakmu menurut hukum perlindungan konsumen di negaramu.</p>
            <h3>Ketersediaan</h3>
            <p>Kami berusaha menjaga game berjalan baik, tetapi tidak bisa menjanjikan game selalu bebas dari kesalahan atau semua fiturnya tidak berubah. Game bisa diperbarui untuk memperbaiki masalah, menyeimbangkan permainan, atau memenuhi aturan Google Play.</p>
            <h3>Tanggung jawab</h3>
            <p>Sejauh diizinkan hukum, Baskom tidak bertanggung jawab atas kerugian tidak langsung dari pemakaian game, misalnya progres yang hilang karena HP rusak.</p>
            <h3>Perubahan dan kontak</h3>
            <p>Kalau ketentuan ini berubah, isi dan tanggal di halaman ini ikut diperbarui. Pertanyaan bisa dikirim ke <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Bensy') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Terms of Service - Bensy</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: June 19, 2026</p>
            <p>These Terms of Service ("Terms") govern your access to and use of Bensy, operated by BaskomLabs.</p>
            
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing or using the App, you confirm that you are at least 13 years old and agree to comply with these Terms.</p>
            
            <h3>2. Limitation of Liability</h3>
            <p>To the maximum extent permitted by law, BaskomLabs shall not be liable for any indirect, incidental, special, consequential, or punitive damages.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'PembacaKUE') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Terms of Service - PembacaKUE</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: July 13, 2026</p>
            <p>These Terms of Service ("Terms") govern your access to and use of PembacaKUE, operated by BaskomLabs.</p>
            
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing or using the App, you agree to comply with these Terms. You also agree to use this application only for lawful purposes, such as verifying your own identity or identities you are explicitly authorized to process.</p>
            
            <h3>2. Prohibited Conduct</h3>
            <p>You may not use this application to facilitate identity theft, unauthorized data harvesting, or any other illegal activities.</p>
            
            <h3>3. Limitation of Liability</h3>
            <p>The App is provided "as is". To the maximum extent permitted by law, BaskomLabs shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the application.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Yasin Tahlil NU') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Disclaimer (S&K) - Yasin Tahlil Maulid NU</h2>
            <Link to="/home" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Terakhir diperbarui: Juli 2026</p>
            <p>Segala informasi dan teks bacaan (Yasin, Tahlil, Maulid, dll) yang terdapat dalam aplikasi <strong>Yasin Tahlil Maulid NU</strong> diterbitkan dengan tujuan baik dan semata-mata untuk memfasilitasi umat Islam dalam beribadah secara digital.</p>
            
            <h3>1. Keakuratan Konten</h3>
            <p>Kami telah berusaha semaksimal mungkin untuk memastikan bahwa teks Arab, transliterasi, maupun terjemahan yang ada dalam aplikasi ini akurat dan bersumber dari referensi yang mu'tabar (terpercaya). Namun, pengembang tidak memberikan jaminan mutlak atas ketiadaan kesalahan ketik (typo) maupun kealpaan dalam penyalinan.</p>
            
            <h3>2. Rujukan Utama</h3>
            <p>Aplikasi ini hanyalah sebuah sarana digital. Dalam hal terjadi perbedaan redaksi, ketidakpastian hukum fiqih, atau keraguan dalam pelafalan bacaan, pengguna sangat disarankan untuk merujuk kembali kepada Al-Qur'an fisik, kitab kuning aslinya, atau bertanya langsung kepada kyai, ustadz, maupun guru ngaji yang mumpuni.</p>
            
            <h3>3. Penggunaan Aplikasi</h3>
            <p>Setiap tindakan yang Anda ambil berdasarkan informasi yang Anda temukan di aplikasi ini sepenuhnya merupakan risiko Anda sendiri. Pengembang tidak bertanggung jawab atas segala kerugian maupun konsekuensi spiritual yang timbul dari penggunaan aplikasi ini.</p>
            
            <h3>4. Koreksi &amp; Masukan</h3>
            <p>Kami sangat terbuka terhadap koreksi, teguran, maupun saran yang membangun apabila Anda menemukan kesalahan pada teks bacaan di aplikasi ini agar dapat segera kami perbaiki pada pembaruan (update) selanjutnya.</p>
          </div>
        </div>
      </section>
    );
  }

  return null;
}

export default TermsOfService;
