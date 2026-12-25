import { Link } from 'react-router-dom';

function PrivacyPolicy({ app }) {
  if (app === 'Copro') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Copro</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: November 30, 2026 (version 2026-11) · App ID id.copro.app · <a href="#id">Bahasa Indonesia ↓</a> · <Link to="/help-copro">Help</Link></p>
            <p><strong>Copro</strong> ("the app", "we", "our") is an office coffee pre-order service operated by BaskomLabs, available as an Android app and a web app (copro.baskom.fun). You order for the next working day, pay with QRIS and pick up at an office pickup point.</p>
            <p><strong>In short:</strong> we keep only what is needed to take, pay for and hand over your order. No ads, no third-party analytics, and you can delete your account from the app at any time.</p>

            <h3>1. Data we collect</h3>
            <ul>
              <li><strong>Account</strong>: your email (used to sign in with a one-time code), your name, and optionally your phone number. The phone number lets the cashier add stamps to your card and grants the welcome stamps once per number.</li>
              <li><strong>Orders</strong>: items, pickup date and pickup point, order status, stamps, vouchers and coffee credit.</li>
              <li><strong>Payments</strong>: amount, QRIS reference and payment status. You pay in your own banking or e-wallet app; we never see your bank account, card or e-wallet balance.</li>
              <li><strong>Device</strong>: a notification token (Firebase Cloud Messaging on Android, Web Push in the browser) so we can tell you when payment is received and your order is ready.</li>
              <li><strong>In-app activity</strong>: simple first-party events (for example "order placed") stored with your account to run and improve the service. They are not shared with analytics or advertising companies.</li>
            </ul>

            <h3>2. What we never collect</h3>
            <p>Location, contacts, photos, files, banking credentials, or your payment app's data.</p>

            <h3>3. Where data is stored and who processes it</h3>
            <ul>
              <li><strong>Cloudflare</strong> (Workers, D1 and Pages) hosts the server, database and web app.</li>
              <li><strong>Flash Mobile / MotionPay</strong> (QRIS acquirer) creates the QRIS code and confirms payment status.</li>
              <li><strong>Resend</strong> delivers sign-in and account emails.</li>
              <li><strong>Google Firebase Cloud Messaging</strong> and browser push services deliver notifications.</li>
            </ul>
            <p>We do not sell personal data and do not share it for advertising. All connections use HTTPS.</p>

            <h3>4. Retention and deletion</h3>
            <div className="alert-box">
              <strong>How to delete your account:</strong><br/>
              Open the app &gt; <strong>Profil</strong> &gt; <strong>Akun</strong> &gt; <strong>Hapus akun</strong> and confirm with the code sent to your email. Your email, name, phone number, stamps, vouchers, coffee credit and notification tokens are deleted. Past orders and payments are kept without your identity for financial records. A record that a phone number already received the welcome stamps is kept so the bonus is given only once. You can also email us to request deletion.
            </div>

            <h3>5. Changes and contact</h3>
            <p>If this policy changes, we update this page and its effective date before the change takes effect. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi Copro (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku sejak 30 November 2026 (versi 2026-11) · <Link to="/help-copro">Bantuan</Link></p>
            <p><strong>Copro</strong> adalah layanan pre-order kopi kantor yang dikelola BaskomLabs, tersedia sebagai aplikasi Android dan aplikasi web (copro.baskom.fun). Kamu memesan untuk hari kerja berikutnya, membayar dengan QRIS, dan mengambil pesanan di titik ambil kantor.</p>
            <p><strong>Singkatnya:</strong> kami hanya menyimpan yang dibutuhkan untuk menerima, membayar, dan menyerahkan pesananmu. Tanpa iklan, tanpa analitik pihak ketiga, dan akun bisa kamu hapus dari aplikasi kapan saja.</p>

            <h3>1. Data yang kami ambil</h3>
            <ul>
              <li><strong>Akun</strong>: email (untuk masuk dengan kode sekali pakai), nama, dan nomor HP bila kamu mengisinya. Nomor HP dipakai kasir untuk menambah stempel dan memberi stempel sambutan sekali per nomor.</li>
              <li><strong>Pesanan</strong>: menu, tanggal dan titik ambil, status pesanan, stempel, voucher, dan jatah kopi.</li>
              <li><strong>Pembayaran</strong>: nominal, referensi QRIS, dan status pembayaran. Kamu membayar di aplikasi bank atau e-wallet sendiri; kami tidak pernah melihat rekening, kartu, atau saldo e-wallet kamu.</li>
              <li><strong>Perangkat</strong>: token notifikasi (Firebase Cloud Messaging di Android, Web Push di browser) agar kami bisa mengabari saat pembayaran diterima dan pesanan siap.</li>
              <li><strong>Aktivitas di aplikasi</strong>: catatan peristiwa sederhana milik kami sendiri (misalnya "pesanan dibuat") yang tersimpan bersama akunmu untuk menjalankan dan memperbaiki layanan. Tidak dibagikan ke perusahaan analitik atau iklan.</li>
            </ul>

            <h3>2. Yang tidak pernah kami ambil</h3>
            <p>Lokasi, kontak, foto, berkas, data login bank, atau data aplikasi pembayaranmu.</p>

            <h3>3. Tempat penyimpanan dan pemroses data</h3>
            <ul>
              <li><strong>Cloudflare</strong> (Workers, D1, dan Pages) menjadi tempat server, basis data, dan aplikasi web.</li>
              <li><strong>Flash Mobile / MotionPay</strong> (acquirer QRIS) membuat kode QRIS dan memastikan status pembayaran.</li>
              <li><strong>Resend</strong> mengirim email masuk dan email akun.</li>
              <li><strong>Google Firebase Cloud Messaging</strong> dan layanan push browser mengirim notifikasi.</li>
            </ul>
            <p>Kami tidak menjual data pribadi dan tidak membagikannya untuk iklan. Semua koneksi memakai HTTPS.</p>

            <h3>4. Masa simpan dan penghapusan</h3>
            <div className="alert-box">
              <strong>Cara menghapus akun:</strong><br/>
              Buka aplikasi &gt; <strong>Profil</strong> &gt; <strong>Akun</strong> &gt; <strong>Hapus akun</strong>, lalu konfirmasi dengan kode dari email. Email, nama, nomor HP, stempel, voucher, jatah kopi, dan token notifikasi dihapus. Riwayat pesanan dan pembayaran tetap disimpan tanpa identitasmu untuk catatan keuangan. Catatan bahwa sebuah nomor HP sudah menerima stempel sambutan tetap disimpan agar bonus hanya diberikan sekali. Kamu juga bisa meminta penghapusan lewat email.
            </div>

            <h3>5. Perubahan dan kontak</h3>
            <p>Jika kebijakan ini berubah, kami memperbarui halaman ini beserta tanggal berlakunya sebelum perubahan diterapkan. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Padifall') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Padifall</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 25, 2026 · App ID id.baskom.padifall · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p>Padifall is a rice terrace block puzzle game for Android, made by Baskom. This page explains what data the game uses, why, and how to delete it.</p>
            <h3>Stored on your phone</h3>
            <p>Your board, scores, landscapes, and settings are stored on your phone. The game has no accounts of its own and does not ask for your name, phone number, contacts, photos, or GPS location. If Android backup is on, Google may keep a copy of this data in your Google account.</p>
            <h3>Google Play Games</h3>
            <p>If your phone is signed in to Google Play Games, the game saves your progress to your own Google Play Games account and unlocks achievements. The saved progress is your best score, number of harvested terraces, days played, rounds played, and longest flow. This keeps your progress when you change phones. We do not receive your name, email, or friends list, and your settings and consent choices are not saved there. The game is fully playable without Google Play Games. Google explains how it handles data in its <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
            <h3>Gameplay data, only if you allow it</h3>
            <p>Early on, usually before your first round, the game asks whether it may send gameplay data. If you allow it, we receive events such as round started, round finished, score, number of moves, how full the field was, time between rounds, help used, and settings chosen. Events from before your answer are kept on the phone and are only sent if you allow it. They come with a random number created by the game, the game version, Android version, memory size, and phone language. We use them to fix parts of the game that are too hard or unclear. Google Analytics for Firebase processes this data.</p>
            <p>If you say no, this data is not sent and the full game still works. You can change this in Settings at any time.</p>
            <h3>Crash reports and remote settings</h3>
            <p>Crash reports follow the same choice. If you allow gameplay data and the game crashes, Firebase Crashlytics sends a report with the phone model, Android version, and the part of the code that failed. Firebase Remote Config adjusts game values such as the daily number of videos and needs an installation number from Firebase. It works even if gameplay data is not allowed.</p>
            <h3>Ads</h3>
            <p>Padifall only shows reward videos that you choose to watch. They are served through Unity LevelPlay, with the ironSource and Unity Ads networks. They and their partners may use your advertising ID, IP address, approximate location from the IP address, device data, and interactions with ads to show and measure ads and to prevent ad fraud. Before the first video loads, the game asks whether ads may match your interests. You can change the answer in Settings. Unity explains how it handles data in its <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. You can delete the advertising ID in Android settings.</p>
            <p>The game does not show ads in the European Economic Area, the United Kingdom, or Switzerland. To know this, it checks the country code of the network, SIM, and phone settings, and the time zone. This check happens on your phone and the result is not sent.</p>
            <h3>Purchases</h3>
            <p>Google Play processes payments. We do not receive card numbers or bank details. The game only checks whether the Farmer Card has been bought.</p>
            <h3>Reminders</h3>
            <p>Daily reminders are created on your phone and are only on if you pick a time.</p>
            <h3>Player age</h3>
            <p>Padifall is meant for players aged 13 and over.</p>
            <h3>Deleting data</h3>
            <p>Open Settings in the game and tap the option to delete all data. Your progress on the phone and in Google Play Games is erased, and gameplay data stops being sent. If the phone is offline, the Google Play Games save is erased the next time the game opens with internet. Achievements stay in your Google Play Games account and can be deleted in the Google Play Games app. Uninstalling the app only removes the data on the phone. To ask us to delete gameplay data that was already sent, email <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
            <h3>Changes</h3>
            <p>If this policy changes, we update the text and date on this page.</p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi Padifall (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku mulai 25 Desember 2026</p>
            <p>Padifall adalah game puzzle balok sawah terasering untuk Android, dibuat oleh Baskom. Halaman ini menjelaskan data apa yang dipakai game, untuk apa, dan cara menghapusnya.</p>
            <h3>Yang tersimpan di HP kamu</h3>
            <p>Papan, skor, pemandangan, dan setelan disimpan di HP. Game ini tidak punya akun sendiri dan tidak meminta nama, nomor telepon, kontak, foto, atau lokasi GPS. Kalau cadangan Android aktif, Google bisa menyimpan salinan data ini di akun Google kamu.</p>
            <h3>Google Play Games</h3>
            <p>Kalau HP kamu masuk ke Google Play Games, game menyimpan progres ke akun Google Play Games milikmu dan membuka achievement. Progres yang disimpan adalah skor terbaik, jumlah teras yang dipanen, jumlah hari bermain, jumlah ronde, dan aliran terpanjang. Gunanya supaya progresmu tetap ada saat ganti HP. Kami tidak menerima nama, email, atau daftar temanmu, dan setelan serta pilihan izinmu tidak ikut disimpan di sana. Tanpa Google Play Games, game tetap bisa dimainkan penuh. Cara Google mengolah data dijelaskan di <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">kebijakan privasi Google</a>.</p>
            <h3>Data permainan, hanya kalau kamu mengizinkan</h3>
            <p>Di awal, biasanya sebelum ronde pertama, game bertanya apakah boleh mengirim data permainan. Kalau kamu mengizinkan, kami menerima kejadian seperti ronde mulai, ronde selesai, skor, jumlah langkah, seberapa penuh sawahnya, jeda antar ronde, bantuan yang dipakai, dan pilihan setelan. Kejadian sebelum kamu menjawab disimpan di HP dan hanya dikirim kalau kamu mengizinkan. Data ini disertai nomor acak yang dibuat game, versi game, versi Android, kapasitas memori, dan bahasa HP. Kami memakainya untuk memperbaiki bagian yang terlalu sulit atau membingungkan. Pengolahnya Google Analytics for Firebase.</p>
            <p>Kalau kamu menolak, data ini tidak dikirim dan game tetap berjalan penuh. Pilihan ini bisa diubah kapan saja di Setelan.</p>
            <h3>Laporan error dan pengaturan jarak jauh</h3>
            <p>Laporan error mengikuti pilihan yang sama. Kalau kamu mengizinkan data permainan dan game berhenti mendadak, Firebase Crashlytics mengirim laporan berisi jenis HP, versi Android, dan bagian kode yang bermasalah. Firebase Remote Config dipakai untuk menyesuaikan angka permainan, misalnya jumlah video per hari, dan membutuhkan nomor instalasi dari Firebase. Bagian ini tetap berjalan walau data permainan tidak diizinkan.</p>
            <h3>Iklan</h3>
            <p>Padifall hanya menampilkan video hadiah yang kamu pilih sendiri. Videonya disediakan lewat Unity LevelPlay, dengan jaringan iklan ironSource dan Unity Ads. Mereka dan mitranya bisa memakai ID iklan, alamat IP, perkiraan lokasi dari alamat IP, data perangkat, dan interaksi dengan iklan untuk menampilkan, mengukur, serta mencegah kecurangan iklan. Sebelum video pertama dimuat, game bertanya apakah iklannya boleh disesuaikan dengan minatmu. Jawabannya bisa diubah di Setelan. Cara Unity mengolah data dijelaskan di <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" target="_blank" rel="noopener noreferrer">kebijakan privasi Unity</a>. ID iklan bisa dihapus dari pengaturan Android.</p>
            <p>Game tidak menampilkan iklan di Wilayah Ekonomi Eropa, Inggris, dan Swiss. Untuk mengetahuinya, game memeriksa kode negara dari jaringan, SIM, dan setelan HP, serta zona waktunya. Pemeriksaan ini terjadi di HP dan hasilnya tidak dikirim.</p>
            <h3>Pembelian</h3>
            <p>Pembayaran diproses Google Play. Kami tidak menerima nomor kartu atau data rekening. Game hanya memeriksa apakah Kartu Petani sudah dibeli.</p>
            <h3>Pengingat</h3>
            <p>Pengingat harian dibuat di HP dan hanya aktif kalau kamu memilih jamnya.</p>
            <h3>Usia pemain</h3>
            <p>Padifall ditujukan untuk pemain berusia 13 tahun ke atas.</p>
            <h3>Menghapus data</h3>
            <p>Buka Setelan di dalam game, lalu tekan pilihan untuk menghapus semua data. Progres di HP dan simpanan di Google Play Games terhapus, dan pengiriman data permainan berhenti. Kalau HP sedang offline, simpanan di Google Play Games dihapus saat game dibuka lagi dengan internet. Achievement tetap ada di akun Google Play Games dan bisa dihapus dari aplikasi Google Play Games. Menghapus aplikasi hanya menghapus data di HP. Untuk meminta penghapusan data permainan yang sudah terkirim, kirim email ke <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
            <h3>Perubahan</h3>
            <p>Kalau kebijakan ini berubah, isi dan tanggal di halaman ini ikut diperbarui.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Rak Rame') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Rak Rame</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 25, 2026 · App ID id.baskom.rakrame · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p>Rak Rame is a goods sorting puzzle game for Android, made by Baskom. This page explains what data the game uses, why, and how to delete it.</p>
            <h3>Stored on your phone</h3>
            <p>Levels, coins, stars, customer cards, and settings are stored on your phone. The game has no accounts and does not ask for your name, phone number, contacts, photos, or GPS location. If Android backup is on, Google may keep a copy of this data in your Google account.</p>
            <h3>Google Play Games</h3>
            <p>From version 1.3.0, if your phone is signed in to Google Play Games, the game saves your levels, stars, coins, cards, gifts, and streak to your own Google Play Games account and unlocks achievements. This keeps your progress when you change phones. Google recognizes players by their Play Games profile, such as player name and avatar. The game does not read that profile. We do not receive your name, email, or friends list, and your settings and consent choices are not saved there. The game is fully playable without Google Play Games. Google explains how it handles data in its <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
            <h3>Gameplay data, only if you allow it</h3>
            <p>After the first few levels, the game asks whether it may send gameplay data. If you tap "Boleh" (allow), we receive events such as level started, level finished, number of moves, help used, and settings chosen. These come with a random number created by the game, the game version, Android version, memory size, and phone language. We use them to fix levels that are too hard. Google Analytics for Firebase processes this data.</p>
            <p>If you tap "Tidak usah" (no thanks), this data is not sent and the full game still works. You can change this in Settings.</p>
            <h3>Crash reports and remote settings</h3>
            <p>Crash reports follow the same choice. If you allowed it and the game crashes, Firebase Crashlytics sends a report with your phone model, Android version, and the part of the code that failed. Firebase Remote Config is used to adjust game values and needs an installation ID from Firebase. This part runs even if gameplay data is not allowed.</p>
            <h3>Ads</h3>
            <p>Rak Rame only shows reward videos that you choose to watch. They are served through Unity LevelPlay, with the ironSource and Unity Ads networks. They and their partners may use your advertising ID, IP address, approximate location from your IP address, device data, and interactions with ads to show and measure ads and to prevent ad fraud. Before the first video loads, the game asks whether ads may be tailored to your interests. You can change your answer in Settings. Unity explains how it handles data in its <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. You can delete your advertising ID in Android settings. The game shows no ads in the European Economic Area, the United Kingdom, or Switzerland. To know this, it checks the country code from your network, SIM, and phone settings, and your time zone. This check happens on your phone and the result is not sent anywhere.</p>
            <h3>Purchases</h3>
            <p>Google Play processes payments. We do not receive card numbers or bank details. The game only checks whether the Kartu Pelanggan Setia (loyal customer card) has been bought.</p>
            <h3>Reminders</h3>
            <p>Daily board reminders are created on your phone and are only on if you pick a time.</p>
            <h3>Player age</h3>
            <p>Rak Rame is meant for players aged 13 and over.</p>
            <h3>Deleting data</h3>
            <p>Open Settings in the game and tap "Hapus semua data" (delete all data). Your progress on the phone and in Google Play Games is erased, and gameplay data stops being sent. If the phone is offline, the Google Play Games save is erased the next time the game opens with internet. Achievements stay in your Google Play Games account and can be deleted in the Google Play Games app. Uninstalling the app only removes the data on the phone. To ask us to delete gameplay data that was already sent, email <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
            <h3>Changes</h3>
            <p>If this policy changes, we update the text and date on this page.</p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi Rak Rame (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku mulai 25 Desember 2026</p>
            <p>Rak Rame adalah game puzzle susun barang untuk Android, dibuat oleh Baskom. Halaman ini menjelaskan data apa yang dipakai game, untuk apa, dan cara menghapusnya.</p>
            <h3>Yang tersimpan di HP kamu</h3>
            <p>Level, koin, bintang, kartu pelanggan, dan pengaturan disimpan di HP. Game ini tidak punya akun dan tidak meminta nama, nomor telepon, kontak, foto, atau lokasi GPS. Kalau cadangan Android aktif, Google bisa menyimpan salinan data ini di akun Google kamu.</p>
            <h3>Google Play Games</h3>
            <p>Mulai versi 1.3.0, kalau HP kamu masuk ke Google Play Games, game menyimpan level, bintang, koin, kartu, hadiah, dan streak ke akun Google Play Games milikmu, lalu membuka achievement. Gunanya supaya progresmu tetap ada saat ganti HP. Simpanan ini ada di akunmu sendiri. Google mengenali pemain lewat profil Play Games, seperti nama pemain dan avatar. Game tidak membaca profil itu. Kami tidak menerima nama, email, atau daftar temanmu, dan pengaturan serta pilihan izinmu tidak ikut disimpan di sana. Tanpa Google Play Games, game tetap bisa dimainkan penuh. Cara Google mengolah data dijelaskan di <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">kebijakan privasi Google</a>.</p>
            <h3>Data permainan, hanya kalau kamu mengizinkan</h3>
            <p>Setelah beberapa level pertama, game bertanya apakah boleh mengirim data permainan. Kalau kamu menekan "Boleh", kami menerima kejadian seperti level mulai, level selesai, jumlah langkah, bantuan yang dipakai, dan pilihan pengaturan. Data ini disertai nomor acak yang dibuat game, versi game, versi Android, kapasitas memori, dan bahasa HP. Kami memakainya untuk memperbaiki level yang terlalu sulit. Pengolahnya Google Analytics for Firebase.</p>
            <p>Kalau kamu menekan "Tidak usah", data ini tidak dikirim dan game tetap berjalan penuh. Pilihan ini bisa diubah di Pengaturan.</p>
            <h3>Laporan error dan pengaturan jarak jauh</h3>
            <p>Laporan error mengikuti pilihan yang sama. Kalau kamu menekan "Boleh" dan game berhenti mendadak, Firebase Crashlytics mengirim laporan berisi jenis HP, versi Android, dan bagian kode yang bermasalah. Firebase Remote Config dipakai untuk menyesuaikan angka permainan dan membutuhkan nomor instalasi dari Firebase. Bagian ini tetap berjalan walau data permainan tidak diizinkan.</p>
            <h3>Iklan</h3>
            <p>Rak Rame hanya menampilkan video hadiah yang kamu pilih sendiri. Videonya disediakan lewat Unity LevelPlay, dengan jaringan iklan ironSource dan Unity Ads. Mereka dan mitranya bisa memakai ID iklan, alamat IP, perkiraan lokasi dari alamat IP, data perangkat, dan interaksi dengan iklan untuk menampilkan, mengukur, serta mencegah kecurangan iklan. Sebelum video pertama dimuat, game bertanya apakah iklannya boleh disesuaikan dengan minatmu. Jawabannya bisa diubah di Pengaturan. Cara Unity mengolah data dijelaskan di <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" target="_blank" rel="noopener noreferrer">kebijakan privasi Unity</a>. ID iklan bisa dihapus dari pengaturan Android. Game tidak menampilkan iklan di Wilayah Ekonomi Eropa, Inggris, dan Swiss. Untuk mengetahuinya, game memeriksa kode negara dari jaringan, SIM, setelan, dan zona waktu HP. Pemeriksaan ini terjadi di HP dan hasilnya tidak dikirim.</p>
            <h3>Pembelian</h3>
            <p>Pembayaran diproses Google Play. Kami tidak menerima nomor kartu atau data rekening. Game hanya memeriksa apakah Kartu Pelanggan Setia sudah dibeli.</p>
            <h3>Pengingat</h3>
            <p>Pengingat papan harian dibuat di HP dan hanya aktif kalau kamu memilih jamnya.</p>
            <h3>Usia pemain</h3>
            <p>Rak Rame ditujukan untuk pemain berusia 13 tahun ke atas.</p>
            <h3>Menghapus data</h3>
            <p>Buka Pengaturan di dalam game, lalu tekan "Hapus semua data". Progres di HP dan simpanan di Google Play Games terhapus, dan pengiriman data permainan berhenti. Kalau HP sedang offline, simpanan di Google Play Games dihapus saat game dibuka lagi dengan internet. Achievement tetap ada di akun Google Play Games dan bisa dihapus dari aplikasi Google Play Games. Menghapus aplikasi hanya menghapus data di HP. Untuk meminta penghapusan data permainan yang sudah terkirim, kirim email ke <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
            <h3>Perubahan</h3>
            <p>Kalau kebijakan ini berubah, isi dan tanggal di halaman ini ikut diperbarui.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Jaganak') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Jaganak</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 22, 2026 (version 2026-12-22) · App ID id.baskomlabs.jaganak · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p><strong>Jaganak</strong> ("the app", "we", "our") is a parental companion app operated by BaskomLabs. Parents install it on their own phone, and with the family's agreement on the child's phone, to set screen-time limits, block harmful sites and apps, and know that the child arrived safely. The app is used by parents; the child's phone runs a companion mode that parents set up.</p>
            <p><strong>In short:</strong> we collect only what the features need, we never sell or share data with advertisers, there are no ads or advertising trackers, and parents can download or delete all family data at any time.</p>

            <h3>1. Data from parents</h3>
            <ul>
              <li><strong>Sign-in</strong>: your name and email from Google or Apple sign-in, or your phone number if you sign in with a WhatsApp code.</li>
              <li><strong>Family settings</strong>: rules, schedules, the Family Agreement, safe spots (such as home and school) and your family blocklist.</li>
            </ul>

            <h3>2. Data from the child's phone</h3>
            <ul>
              <li><strong>Profile</strong>: the child's nickname and age, entered by a parent. No account is created for the child.</li>
              <li><strong>App usage</strong> (Android): the names of apps used today and for how long, used to enforce limits and show a daily summary. Kept for 90 days.</li>
              <li><strong>Installed apps</strong> (Android): the list of apps on the child's phone is sent to parents so they can choose apps to block, and parents are told when a new app is installed. The list is kept while the child's profile exists; new-app alerts are kept for 90 days.</li>
              <li><strong>Site names</strong> (Android): the name of a site closed by the filter and the name of a game top-up site that is opened are sent to parents. Kept for 90 days. Names of other sites are not stored or uploaded.</li>
              <li><strong>Location</strong>: collected only in the mode the parent chooses (only during "Pamit" trips, during Pamit and school hours, or always; the child is told whenever this changes), when the child presses Emergency, or when a parent asks. Jaganak collects location <strong>in the background, even when the app is closed or not in use</strong>, to tell parents about a Pamit trip and about arriving at or leaving a safe spot. Location points are shown only to parents in the same family. Caregivers invited by a parent receive Pamit and safe-spot alerts, but not location points. Location points and safe-spot alerts are deleted automatically after 1, 3 or 7 days, as chosen by the parent.</li>
              <li><strong>Battery level and protection status</strong> (which Jaganak permissions are on), what the child writes in the app (such as a Pamit destination or a reason for asking more time), and a <strong>notification token</strong> (Firebase Cloud Messaging) so the app can deliver alerts.</li>
            </ul>

            <h3>3. Site filter</h3>
            <p>On Android the app uses a local VPN on the device as a DNS filter that blocks gambling, illegal lending, adult and family-blocked sites. Site names are checked against a list stored on the device. Names that are not blocked are passed to the DNS server of the network the phone is using, as they would be without the filter; Jaganak does not add a DNS server of its own or of a third party. Other traffic does not go through this VPN. Page contents are not read. The only site names sent to parents are blocked sites and game top-up sites, as described in section 2.</p>

            <h3>4. What we never collect</h3>
            <p>Message contents, photos, contacts, call logs, voice recordings and full browsing history.</p>

            <h3>5. Where data is stored and who processes it</h3>
            <ul>
              <li><strong>Cloudflare</strong> (Workers and D1) hosts the app's server and database.</li>
              <li><strong>Google Firebase Cloud Messaging</strong> and Apple Push Notification service deliver notifications.</li>
              <li><strong>Google</strong> and <strong>Apple</strong> handle sign-in; a WhatsApp message delivers sign-in codes for phone sign-in.</li>
              <li><strong>Google Firebase Crashlytics</strong> (Android) receives a crash report when the app crashes: the error, device model, Android version, app state and a random installation ID. It contains no names, locations or app-usage data and is used only to fix bugs.</li>
              <li><strong>OpenFreeMap</strong> (map tiles from OpenStreetMap data) draws the map in the parent's app. Your phone downloads the map area around the location being shown; coordinates and family data are not sent with that request.</li>
            </ul>
            <p>We do not sell personal data and do not share it for advertising. All connections use HTTPS.</p>

            <h3>6. Children and consent</h3>
            <p>Child data is processed with the consent of the parent who creates the child's profile, in line with Indonesia's Personal Data Protection Law (UU PDP). The child's phone then shows what is collected and asks for agreement; nothing on that phone is monitored or uploaded before "Setuju dan lanjut" (Agree and continue) is pressed. Location, site filter (VPN) and app-usage access are each explained again before Android asks for the permission. The child's phone shows a "Jaganak aktif" notification while protection is on. If that notification is turned off, app usage, installed apps, site names and background location stop being sent and parents are told; the app icon is never hidden.</p>

            <h3>7. Retention, download and deletion</h3>
            <div className="alert-box">
              <strong>How to download or delete your data:</strong><br/>
              Open the app &gt; <strong>Akun</strong> &gt; <strong>Data keluarga</strong>. Choose <strong>Unduh semua data</strong> to get a copy, or <strong>Hapus akun dan semua data</strong> to permanently delete the child profiles, rules, agreement, location history and usage. If a second parent remains, the family data stays available to them. You can also email us to request deletion.
            </div>
            <p>Location: 1, 3 or 7 days. App usage, site names, new-app alerts, Pamit trips, time requests and other activity: 90 days. Installed-app list, latest battery and protection status, safe spots, Family Agreements, the record of consent, profile and settings: until the account is deleted.</p>

            <h3>8. Changes and contact</h3>
            <p>If this policy changes, we update this page and its effective date before the change takes effect. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi Jaganak (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku sejak 22 Desember 2026 (versi 2026-12-22)</p>
            <p><strong>Jaganak</strong> adalah aplikasi pendamping orang tua yang dikelola BaskomLabs. Orang tua memasangnya di HP sendiri, dan dengan kesepakatan keluarga di HP anak, untuk mengatur batas waktu layar, menutup situs dan aplikasi berbahaya, dan tahu anak sudah sampai dengan selamat. Aplikasi dipakai oleh orang tua; HP anak menjalankan mode pendamping yang diatur orang tua.</p>
            <p><strong>Singkatnya:</strong> kami hanya mengambil data yang dibutuhkan fitur, tidak pernah menjual atau membagikannya ke pengiklan, tanpa iklan atau pelacak iklan, dan orang tua bisa mengunduh atau menghapus semua data keluarga kapan saja.</p>

            <h3>1. Data dari orang tua</h3>
            <ul>
              <li><strong>Masuk</strong>: nama dan email dari Google atau Apple, atau nomor HP bila masuk dengan kode WhatsApp.</li>
              <li><strong>Pengaturan keluarga</strong>: aturan, jadwal, Kesepakatan Keluarga, titik aman (misalnya rumah dan sekolah), dan daftar blokir keluarga.</li>
            </ul>

            <h3>2. Data dari HP anak</h3>
            <ul>
              <li><strong>Profil</strong>: nama panggilan dan usia anak, diisi orang tua. Anak tidak dibuatkan akun.</li>
              <li><strong>Pemakaian aplikasi</strong> (Android): nama aplikasi yang dipakai hari ini dan lamanya, untuk menegakkan batas waktu dan rekap harian. Disimpan 90 hari.</li>
              <li><strong>Aplikasi terpasang</strong> (Android): daftar aplikasi di HP anak dikirim ke orang tua agar bisa memilih aplikasi yang diblokir, dan orang tua dikabari saat ada aplikasi baru dipasang. Daftar disimpan selama profil anak ada; kabar aplikasi baru disimpan 90 hari.</li>
              <li><strong>Nama situs</strong> (Android): nama situs yang ditutup filter dan nama situs top-up game yang dibuka dikirim ke orang tua. Disimpan 90 hari. Nama situs lain tidak disimpan atau diunggah.</li>
              <li><strong>Lokasi</strong>: hanya diambil sesuai mode yang dipilih orang tua (hanya saat Pamit, saat Pamit dan jam sekolah, atau selalu; anak diberi tahu setiap kali pilihan ini berubah), saat anak menekan Darurat, atau saat orang tua meminta. Jaganak mengumpulkan lokasi <strong>di latar belakang, bahkan saat aplikasi ditutup atau tidak digunakan</strong>, untuk mengabari orang tua soal Pamit dan saat anak tiba di atau meninggalkan titik aman. Titik lokasi hanya terlihat oleh orang tua di keluarga yang sama. Pengasuh yang diundang orang tua menerima kabar Pamit dan titik aman, tapi tidak melihat titik lokasi. Titik lokasi dan kabar titik aman terhapus otomatis setelah 1, 3, atau 7 hari sesuai pilihan orang tua.</li>
              <li><strong>Level baterai dan status perlindungan</strong> (izin Jaganak yang menyala), tulisan anak di aplikasi (misalnya tujuan Pamit atau alasan minta tambah waktu), dan <strong>token notifikasi</strong> (Firebase Cloud Messaging) agar kabar bisa terkirim.</li>
            </ul>

            <h3>3. Filter situs</h3>
            <p>Di Android aplikasi memakai VPN lokal di perangkat sebagai filter DNS untuk menutup situs judi, pinjaman ilegal, dewasa, dan daftar blokir keluarga. Nama situs dicocokkan dengan daftar di perangkat. Yang tidak diblokir diteruskan ke server DNS jaringan yang sedang dipakai HP, sama seperti tanpa filter; Jaganak tidak menambahkan server DNS sendiri atau milik pihak ketiga. Lalu lintas lain tidak melewati VPN ini, dan isi halaman tidak dibaca. Nama situs yang dikirim ke orang tua hanya situs yang ditutup dan situs top-up game, seperti di bagian 2.</p>

            <h3>4. Yang tidak pernah kami ambil</h3>
            <p>Isi pesan, foto, kontak, riwayat panggilan, rekaman suara, dan riwayat penelusuran lengkap.</p>

            <h3>5. Tempat penyimpanan dan pemroses data</h3>
            <ul>
              <li><strong>Cloudflare</strong> (Workers dan D1) menjadi tempat server dan basis data aplikasi.</li>
              <li><strong>Google Firebase Cloud Messaging</strong> dan Apple Push Notification service mengirim notifikasi.</li>
              <li><strong>Google</strong> dan <strong>Apple</strong> menangani proses masuk; pesan WhatsApp mengirim kode masuk untuk login dengan nomor HP.</li>
              <li><strong>Google Firebase Crashlytics</strong> (Android) menerima laporan saat aplikasi crash: jenis galat, model perangkat, versi Android, status aplikasi, dan ID instalasi acak. Laporan ini tidak berisi nama, lokasi, atau data pemakaian aplikasi, dan hanya dipakai untuk memperbaiki galat.</li>
              <li><strong>OpenFreeMap</strong> (peta dari data OpenStreetMap) menggambar peta di aplikasi orang tua. HP Anda mengunduh potongan peta di sekitar lokasi yang ditampilkan; koordinat dan data keluarga tidak ikut dikirim dalam permintaan itu.</li>
            </ul>
            <p>Kami tidak menjual data pribadi dan tidak membagikannya untuk iklan. Semua koneksi memakai HTTPS.</p>

            <h3>6. Anak dan persetujuan</h3>
            <p>Data anak diproses atas persetujuan orang tua yang membuat profil anak, sesuai UU Pelindungan Data Pribadi. Setelah itu HP anak menampilkan data apa saja yang diambil dan meminta persetujuan; tidak ada yang dipantau atau dikirim dari HP itu sebelum tombol "Setuju dan lanjut" ditekan. Lokasi, filter situs (VPN), dan akses pemakaian dijelaskan lagi sebelum Android meminta izinnya. HP anak menampilkan notifikasi "Jaganak aktif" selama perlindungan menyala. Kalau notifikasi itu dimatikan, pemakaian, daftar aplikasi, nama situs, dan lokasi latar belakang berhenti dikirim dan orang tua diberi tahu; ikon aplikasi tidak pernah disembunyikan.</p>

            <h3>7. Masa simpan, unduh, dan hapus</h3>
            <div className="alert-box">
              <strong>Cara mengunduh atau menghapus data:</strong><br/>
              Buka aplikasi &gt; <strong>Akun</strong> &gt; <strong>Data keluarga</strong>. Pilih <strong>Unduh semua data</strong> untuk mendapat salinan, atau <strong>Hapus akun dan semua data</strong> untuk menghapus permanen profil anak, aturan, Kesepakatan, riwayat lokasi, dan pemakaian. Bila ada orang tua kedua, data keluarga tetap ada untuknya. Anda juga bisa meminta penghapusan lewat email.
            </div>
            <p>Lokasi: 1, 3, atau 7 hari. Pemakaian aplikasi, nama situs, kabar aplikasi baru, Pamit, permintaan waktu, dan riwayat lainnya: 90 hari. Daftar aplikasi terpasang, status baterai dan perlindungan terakhir, titik aman, Kesepakatan Keluarga, catatan persetujuan, profil, dan pengaturan: selama akun ada.</p>

            <h3>8. Perubahan dan kontak</h3>
            <p>Jika kebijakan ini berubah, kami memperbarui halaman ini beserta tanggal berlakunya sebelum perubahan diterapkan. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'QRSTU') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - QRSTU</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 23, 2026 · App ID com.baskom.qrisparser · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p><strong>QRSTU</strong> ("the app", "we", "our") is a QRIS reader, scanner and tracker for Android, operated by BaskomLabs. It only reads and explains QRIS codes. It does not make payments or move money.</p>

            <h3>1. Camera, images and NFC</h3>
            <ul>
              <li><strong>Camera</strong>: used only while you scan. Frames are decoded on your device and are not uploaded.</li>
              <li><strong>Images and shared screenshots</strong>: an image you pick or share is decoded on your device to find the QR code. The image is not uploaded.</li>
              <li><strong>NFC</strong>: used only in Tap mode, to read QRIS Tap data from a phone held against yours. Card data stays hidden until you choose to reveal it.</li>
            </ul>

            <h3>2. Scan history</h3>
            <p>Each scan is saved with its date, merchant, city and amount. As a guest, history stays on your device. If you sign in with Google, your history is also backed up to Firebase Cloud Firestore under your account so it can be restored.</p>

            <h3>3. Account, leaderboard and statistics</h3>
            <ul>
              <li><strong>Firebase Authentication (Google sign-in, optional)</strong>: your Google display name, email address, profile photo and a user ID.</li>
              <li><strong>Leaderboard</strong>: if you are signed in, your display name, profile photo, scan count/points and whether you have Premium are shown to other users.</li>
              <li><strong>Merchant statistics</strong>: merchant names and cities from scanned codes are counted to show aggregate statistics.</li>
              <li><strong>Firebase Remote Config</strong>: fetches app settings. <strong>Firebase Crashlytics</strong>: sends crash reports with device and app technical details.</li>
            </ul>

            <h3>4. Advertising</h3>
            <p>The free version shows ads served through <strong>Unity LevelPlay (ironSource)</strong> mediation, with partner networks including Unity Ads, AppLovin, Pangle, Mintegral and Meta Audience Network. These services may use your device's <strong>Advertising ID</strong> and technical information to show and measure ads, under their own privacy policies. Where required, the app shows Google's consent form (User Messaging Platform) before ads load. You can change your choice at any time in <strong>About → Ad Privacy Settings</strong>, and you can reset or delete your Advertising ID in Android settings.</p>
            <p><strong>Premium</strong> removes all ads. Payment is handled by Google Play Billing; we never receive your card details. If you are signed in, we store your Google Play purchase token and the plan you bought in Firebase Cloud Firestore. We use them to check the purchase with Google Play and turn on your Premium badge. After you delete your account, this data is deleted within a few days.</p>

            <h3>5. Children</h3>
            <p>The app is not directed at children under 13, and we do not knowingly collect data from them.</p>

            <h3>6. Data retention & deletion</h3>
            <div className="alert-box">
                <strong>How to Delete Your Data:</strong><br/>
                Open App &gt; <strong>Settings</strong> &gt; <strong>Account</strong> &gt; <strong>Delete Account</strong>. This permanently removes your account and cloud data. Guest data is removed by clearing the app's data or uninstalling it. You can also email us to request deletion.
            </div>

            <h3>7. Changes and contact</h3>
            <p>If this policy changes, the date at the top is updated. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi QRSTU (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku sejak 23 Desember 2026</p>
            <p><strong>QRSTU</strong> adalah aplikasi Android untuk membaca, memindai dan mencatat QRIS, dikelola oleh BaskomLabs. Aplikasi ini hanya membaca dan menjelaskan kode QRIS, tidak melakukan pembayaran atau memindahkan dana.</p>

            <h3>1. Kamera, gambar dan NFC</h3>
            <ul>
              <li><strong>Kamera</strong>: hanya dipakai saat memindai. Gambar diproses di perangkat dan tidak diunggah.</li>
              <li><strong>Gambar dan screenshot</strong>: gambar yang Anda pilih atau bagikan diproses di perangkat untuk mencari kode QR, dan tidak diunggah.</li>
              <li><strong>NFC</strong>: hanya dipakai di mode Tap untuk membaca data QRIS Tap dari ponsel yang ditempelkan. Data kartu tetap tersembunyi sampai Anda memilih menampilkannya.</li>
            </ul>

            <h3>2. Riwayat scan</h3>
            <p>Setiap scan disimpan dengan tanggal, merchant, kota dan nominal. Sebagai tamu, riwayat hanya ada di perangkat. Jika Anda login dengan Google, riwayat juga dicadangkan ke Firebase Cloud Firestore di akun Anda agar bisa dipulihkan.</p>

            <h3>3. Akun, leaderboard dan statistik</h3>
            <ul>
              <li><strong>Firebase Authentication (login Google, opsional)</strong>: nama tampilan, alamat email, foto profil Google dan ID pengguna.</li>
              <li><strong>Leaderboard</strong>: jika login, nama tampilan, foto profil, jumlah scan/poin dan status Premium Anda terlihat oleh pengguna lain.</li>
              <li><strong>Statistik merchant</strong>: nama dan kota merchant dari kode yang dipindai dihitung untuk statistik gabungan.</li>
              <li><strong>Firebase Remote Config</strong>: mengambil pengaturan aplikasi. <strong>Firebase Crashlytics</strong>: mengirim laporan crash beserta detail teknis perangkat dan aplikasi.</li>
            </ul>

            <h3>4. Iklan</h3>
            <p>Versi gratis menampilkan iklan melalui mediasi <strong>Unity LevelPlay (ironSource)</strong>, dengan jaringan mitra antara lain Unity Ads, AppLovin, Pangle, Mintegral dan Meta Audience Network. Layanan ini dapat memakai <strong>Advertising ID</strong> dan informasi teknis perangkat untuk menampilkan dan mengukur iklan, sesuai kebijakan privasi masing-masing. Bila diwajibkan, aplikasi menampilkan formulir persetujuan Google (User Messaging Platform) sebelum iklan dimuat. Pilihan itu bisa diubah kapan saja lewat <strong>Tentang → Pengaturan Privasi Iklan</strong>, dan Advertising ID bisa direset atau dihapus di pengaturan Android.</p>
            <p><strong>Premium</strong> menghapus semua iklan. Pembayaran ditangani Google Play Billing; kami tidak pernah menerima data kartu Anda. Jika Anda login, kami menyimpan token pembelian Google Play dan paket yang Anda beli di Firebase Cloud Firestore. Data ini dipakai untuk memeriksa pembelian ke Google Play dan menyalakan badge Premium. Setelah Anda menghapus akun, data ini dihapus dalam beberapa hari.</p>

            <h3>5. Anak-anak</h3>
            <p>Aplikasi ini tidak ditujukan untuk anak di bawah 13 tahun dan kami tidak dengan sengaja mengumpulkan data dari mereka.</p>

            <h3>6. Penyimpanan & penghapusan data</h3>
            <div className="alert-box">
                <strong>Cara menghapus data:</strong><br/>
                Buka aplikasi &gt; <strong>Pengaturan</strong> &gt; <strong>Akun</strong> &gt; <strong>Hapus Akun</strong>. Ini menghapus akun dan data cloud Anda secara permanen. Data tamu terhapus dengan membersihkan data aplikasi atau mencopot aplikasi. Anda juga bisa meminta penghapusan lewat email.
            </div>

            <h3>7. Perubahan dan kontak</h3>
            <p>Bila kebijakan ini berubah, tanggal di atas ikut diperbarui. Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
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
            <h2>Privacy Policy - Bensy</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: June 19, 2026</p>
            <p><strong>Bensy</strong> ("we", "our", or "us") is a fuel and vehicle cost tracking application operated by BaskomLabs.</p>
            
            <h3>1. Information We Collect</h3>
            <h4>Account Data (Signed-in users)</h4>
            <ul>
                <li><strong>Google Account profile</strong>: name, email address, and profile picture.</li>
                <li><strong>User ID</strong>: unique identifier issued by Firebase Authentication.</li>
            </ul>
            <h4>Permission-Based Data</h4>
            <ul>
                <li><strong>Camera</strong>: processed entirely on your device using Google ML Kit.</li>
            </ul>
            
            <h3>2. Data Retention & Deletion</h3>
            <div className="alert-box">
                <strong>How to Delete Your Account &amp; Data:</strong><br/>
                Open App &gt; <strong>Profile</strong> &gt; <strong>Account</strong> &gt; <strong>Delete Account</strong>.
            </div>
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
            <h2>Privacy Policy - PembacaKUE</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: December 23, 2026 · App ID com.baskom.pembacakue · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p><strong>PembacaKUE</strong> ("the app", "we", "our") reads the balance and transaction history of Indonesian electronic money cards (e-Money/e-Toll, Flazz, TapCash, Brizzi, JakCard) over NFC. It is operated by BaskomLabs.</p>
            <p><strong>In short:</strong> your card balance, serial number and transaction history are read and stored on your own device. Card contents are never sent to any server, and the app cannot change your balance: it only reads, it never writes.</p>

            <h3>1. Data that stays on your device</h3>
            <ul>
              <li><strong>Card balance and transaction history</strong>, read over NFC each time you tap a card and, if history is on, kept in the app's local database.</li>
              <li><strong>Card nicknames</strong> you give yourself.</li>
              <li><strong>Preferences</strong>: language, balance voice, vehicle class and your ad-consent choice.</li>
            </ul>
            <p>Delete all of this at any time with <strong>Settings → Delete All History</strong>, or by uninstalling. History saving can be switched off entirely in <strong>Settings → Save Scan History</strong>.</p>

            <h3>2. Data sent to our servers</h3>
            <ul>
              <li><strong>A random code per card</strong>, the <strong>card type</strong> and the <strong>read date</strong>: used to count how many different cards are read so we know which card types need better support. The code is made with a key that exists only on your phone, so we cannot turn it back into the serial number. Turn this off in <strong>Settings → Share Anonymous Statistics</strong>. The server also records when the data arrived.</li>
              <li><strong>A technical log of cards that could not be read</strong>, only if you turn on <strong>Settings → Help Support New Cards</strong>: the random card code, chip type, detected card name, app version, the commands the app sent, and the length and status of the card's replies. The card number and contents are removed before sending.</li>
              <li><strong>Terminal/gate names you enter yourself</strong>: a suggestion for other users, stored with your anonymous ID and readable only by us. If we approve it, other users see only the place name.</li>
              <li><strong>Error reports</strong> through Firebase Crashlytics: the error message and its place in the code, phone model and Android version.</li>
              <li><strong>An anonymous Firebase Authentication ID</strong>, created automatically without email, phone number or any account, stored with the statistics, technical logs and name suggestions to prevent abuse. Data from one installation can therefore be linked together, but not to your name.</li>
            </ul>
            <p><strong>Version 0.78 and older</strong> send a SHA-256 hash of the card serial number with the time of reading. Such a hash can technically be matched back to the serial number. The log of unreadable cards, if turned on, can also contain a JakCard card number. Update to version 0.79 or newer to stop this.</p>
            <p>Your balance and transaction list are <strong>never</strong> sent to our servers.</p>

            <h3>3. Location</h3>
            <p>Location permission is requested only when you open the <strong>Toll Rate Calculator</strong>, and used only while that screen is open. Coordinates are sent to third-party map services to turn them into place names and routes: OpenStreetMap Nominatim, Photon (Komoot) and OSRM. We do not store your location history, on the device or on our servers. Declining location does not affect card reading.</p>

            <h3>4. Advertising</h3>
            <p>The free version shows ads through <strong>ironSource / Unity LevelPlay</strong>, which may use your device's <strong>Advertising ID</strong>. Before ads load, the app checks your consent status through Google's User Messaging Platform. The form and the <strong>Settings → Ad Privacy Settings</strong> menu appear only in regions that require them. Ads still load if that check fails.</p>
            <p>The ad-free subscription stops ads from loading entirely. Payment is handled by Google Play Billing; we never receive or store your card details.</p>

            <h3>5. Data export</h3>
            <p>History export (CSV) creates a file in the app's temporary storage and hands it to Android's share menu. Where it goes is your decision; we do not receive a copy.</p>

            <h3>6. Children</h3>
            <p>The app is not directed at children under 13, and we do not knowingly collect data from them.</p>

            <h3>7. Changes and contact</h3>
            <p>If this policy changes, the date at the top is updated. Questions or deletion requests: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h3>Kebijakan Privasi PembacaKUE (Bahasa Indonesia)</h3>
            <p className="meta">Berlaku sejak 23 Desember 2026</p>
            <p><strong>Ringkasnya:</strong> saldo, nomor seri, dan riwayat transaksi kartu uang elektronik Anda dibaca dan disimpan di perangkat Anda sendiri. Isi kartu tidak pernah kami kirim ke server mana pun, dan kami tidak pernah bisa mengubah saldo kartu Anda. Aplikasi ini hanya membaca, tidak menulis.</p>

            <h3>1. Data yang tetap di perangkat Anda</h3>
            <ul>
              <li><strong>Saldo dan riwayat transaksi kartu</strong>, dibaca lewat NFC setiap kali Anda menempelkan kartu dan (bila fitur riwayat aktif) disimpan di basis data lokal aplikasi.</li>
              <li><strong>Nama panggilan kartu</strong> yang Anda beri sendiri.</li>
              <li><strong>Preferensi</strong>: bahasa, suara pembaca saldo, golongan kendaraan, dan pilihan persetujuan iklan.</li>
            </ul>
            <p>Semua ini bisa dihapus kapan saja lewat <strong>Pengaturan → Hapus Semua Riwayat</strong>, atau dengan mencopot aplikasi. Penyimpanan riwayat bisa dimatikan lewat <strong>Pengaturan → Simpan Riwayat Scan</strong>.</p>

            <h3>2. Data yang dikirim ke server kami</h3>
            <ul>
              <li><strong>Kode acak per kartu</strong>, <strong>jenis kartu</strong> dan <strong>tanggal pembacaan</strong>: untuk menghitung berapa banyak kartu berbeda yang terbaca, supaya kami tahu jenis kartu mana yang perlu didukung lebih baik. Kodenya dibuat dengan kunci yang hanya ada di HP Anda, jadi kami tidak bisa mengembalikannya ke nomor seri kartu. Bisa dimatikan lewat <strong>Pengaturan → Kirim Statistik Anonim</strong>. Server juga mencatat waktu data diterima.</li>
              <li><strong>Log teknis kartu yang gagal dibaca</strong>, hanya kalau Anda menyalakan <strong>Pengaturan → Bantu Dukung Kartu Baru</strong>: kode acak kartu, jenis chip, nama kartu yang terdeteksi, versi aplikasi, perintah yang dikirim aplikasi, serta panjang dan status jawaban kartu. Nomor dan isi kartu dibuang sebelum dikirim.</li>
              <li><strong>Nama terminal/gerbang yang Anda beri sendiri</strong>: usulan untuk pengguna lain, disimpan bersama ID anonim Anda dan hanya bisa dibaca oleh kami. Kalau disetujui, yang tampil ke pengguna lain hanya nama tempatnya.</li>
              <li><strong>Laporan error</strong> lewat Firebase Crashlytics: pesan dan lokasi error di kode, model HP dan versi Android.</li>
              <li><strong>ID anonim Firebase Authentication</strong>, dibuat otomatis tanpa email, nomor telepon atau akun apa pun, ikut tersimpan di statistik, log teknis dan usulan nama untuk mencegah penyalahgunaan. Data dari satu pemasangan aplikasi jadi bisa dikaitkan satu sama lain, tetapi tidak dengan nama Anda.</li>
            </ul>
            <p><strong>Versi 0.78 ke bawah</strong> mengirim hash SHA-256 dari nomor seri kartu beserta jam pembacaannya. Hash seperti itu secara teknis bisa dicocokkan kembali ke nomor serinya. Log kartu yang gagal dibaca, kalau dinyalakan, juga bisa memuat nomor kartu JakCard. Perbarui aplikasi ke versi 0.79 atau lebih baru untuk menghentikannya.</p>
            <p>Nominal saldo dan daftar transaksi <strong>tidak pernah</strong> dikirim ke server kami.</p>

            <h3>3. Lokasi</h3>
            <p>Izin lokasi hanya diminta saat Anda membuka <strong>Kalkulator Tarif Tol</strong>, dan hanya dipakai selama layar itu terbuka. Koordinat dikirim ke layanan peta pihak ketiga untuk diubah menjadi nama tempat dan rute: OpenStreetMap Nominatim, Photon (Komoot) dan OSRM. Kami tidak menyimpan riwayat lokasi Anda. Menolak izin lokasi tidak memengaruhi pembacaan kartu.</p>

            <h3>4. Iklan</h3>
            <p>Versi gratis menampilkan iklan melalui <strong>ironSource / Unity LevelPlay</strong>, yang dapat menggunakan <strong>Advertising ID</strong> perangkat Anda. Sebelum iklan dimuat, aplikasi memeriksa status persetujuan lewat Google User Messaging Platform. Formulir dan menu <strong>Pengaturan → Pengaturan Privasi Iklan</strong> hanya muncul di wilayah yang mewajibkannya. Iklan tetap dimuat kalau pemeriksaan itu gagal.</p>
            <p>Berlangganan bebas iklan menghentikan pemuatan iklan sepenuhnya. Pembayaran ditangani Google Play Billing; kami tidak pernah menerima atau menyimpan data kartu kredit Anda.</p>

            <h3>5. Ekspor data</h3>
            <p>Ekspor Riwayat (CSV) membuat berkas di penyimpanan sementara aplikasi dan menyerahkannya ke menu berbagi Android. Ke mana berkas itu pergi sepenuhnya keputusan Anda; kami tidak menerima salinannya.</p>

            <h3>6. Anak-anak</h3>
            <p>Aplikasi ini tidak ditujukan untuk anak di bawah 13 tahun dan kami tidak dengan sengaja mengumpulkan data dari mereka.</p>

            <h3>7. Perubahan dan kontak</h3>
            <p>Bila kebijakan ini berubah, tanggal di atas ikut diperbarui. Pertanyaan atau permintaan penghapusan data: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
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
            <h2>Privacy Policy - Yasin Tahlil Maulid NU</h2>
            <Link to="/home" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Terakhir diperbarui: Juli 2026</p>
            <p>Kami sangat menghargai privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana aplikasi <strong>Yasin Tahlil Maulid NU</strong> mengumpulkan, menggunakan, dan melindungi informasi saat Anda menggunakan layanan kami.</p>
            
            <h3>1. Pengumpulan Data Pribadi</h3>
            <p>Aplikasi Yasin Tahlil Maulid NU <strong>TIDAK</strong> mengumpulkan, menyimpan, atau membagikan data pribadi Anda (seperti nama, alamat, nomor telepon, atau email) secara sepihak. Aplikasi dapat digunakan sepenuhnya secara offline untuk fitur-fitur bacaan.</p>

            <h3>2. Penggunaan Akses Internet</h3>
            <p>Beberapa fitur tertentu (seperti halaman pembelajaran eksternal atau update konten) mungkin memerlukan akses internet. Data yang dikirim hanya digunakan untuk mengambil konten statis dari server dan tidak melibatkan pengumpulan data perangkat Anda.</p>

            <h3>3. Layanan Pihak Ketiga</h3>
            <p>Aplikasi ini mungkin menggunakan layanan analitik anonim (seperti Firebase Analytics) untuk memahami statistik penggunaan secara umum dan mendeteksi crash aplikasi guna perbaikan di masa mendatang. Data yang dikumpulkan sepenuhnya anonim dan tidak dapat dikaitkan dengan identitas individu Anda.</p>

            <h3>4. Hubungi Kami</h3>
            <p>Jika Anda memiliki pertanyaan atau saran tentang Kebijakan Privasi kami, jangan ragu untuk menghubungi kami di <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a>.</p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Quran Discovery') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Quran Discovery</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: September 24, 2026 · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p><strong>Quran Discovery</strong> ("the app", "we", "our") is a Quran reading and verse-recognition application for Android, operated by BaskomLabs. This policy explains what the app does with your information.</p>
            <p><strong>In short:</strong> no account, no ads, no analytics or tracking. Microphone audio is processed only on your phone and is never stored or uploaded. Your history, bookmarks and notes stay on your device.</p>

            <h3>1. Microphone and audio</h3>
            <ul>
              <li>The microphone is used only after you start it: <strong>Find a verse</strong>, <strong>Listen nearby</strong>, or <strong>Check audio input</strong> in Settings.</li>
              <li>Audio is held in memory and analysed <strong>on your device</strong> by an offline speech model. It is not saved to storage, not written to logs, and never sent to us or anyone else. It is erased when the analysis ends.</li>
              <li><strong>Listen nearby</strong> keeps listening in the background as a foreground service and always shows a notification while it is active. You can stop it from the app or the notification.</li>
              <li>If you choose an audio or video file, the app reads at most its first 30 seconds in memory for recognition. The file is not copied or uploaded.</li>
            </ul>

            <h3>2. Information stored on your device</h3>
            <p>The following is stored only in the app's private storage on your phone. We cannot access it, and it is excluded from Android cloud backup.</p>
            <ul>
              <li><strong>Recognition history</strong>: the verse references found, the time, and whether the input was the microphone or a file. No audio or transcript is kept.</li>
              <li><strong>Bookmarks and personal notes</strong> you create.</li>
              <li><strong>Settings</strong>: language, theme, Arabic text size, display options, your last reading position, and the count of your own "Is this the verse?" answers.</li>
              <li><strong>Downloaded content</strong>: the voice-recognition model (if you download it) and cached meaning, transliteration and tafsir text.</li>
            </ul>

            <h3>3. Internet connections</h3>
            <p>The app connects to the internet only to fetch content you ask for. These requests contain only what is needed (for example a surah or verse number). We do not send identifiers, your history, notes or any audio. As with any web request, the service receives your IP address and basic technical information, which is handled under its own privacy policy.</p>
            <ul>
              <li><strong>GitHub</strong> (github.com): the voice-recognition model, downloaded only when you tap Download. Its integrity is verified on your device.</li>
              <li><strong>Quran.com</strong> (api.quran.com, verses.quran.com): meaning, transliteration and English tafsir when you open a surah or tafsir, and recitation audio when you tap play.</li>
              <li><strong>equran.id</strong>: Indonesian tafsir (Tafsir Kemenag RI) when you open a tafsir in Indonesian.</li>
            </ul>
            <p>Links such as the Tanzil source page, and verses you choose to share, open in other apps (your browser or the share target) under their own policies.</p>

            <h3>4. What we do not do</h3>
            <ul>
              <li>No sign-in or account, and no advertising.</li>
              <li>No analytics, crash-reporting, advertising or tracking SDKs.</li>
              <li>No access to your location, contacts, photos or other files beyond a file you explicitly pick.</li>
              <li>We do not sell, rent or share personal data, and we do not collect it in the first place.</li>
            </ul>

            <h3>5. Permissions</h3>
            <ul>
              <li><strong>Microphone</strong>: to recognise recited verses, on your request only.</li>
              <li><strong>Notifications</strong>: model download progress and the Listen nearby status.</li>
              <li><strong>Foreground service (microphone, data sync)</strong>: to keep Listen nearby and the model download running with a visible notification.</li>
              <li><strong>Internet</strong>: for the content described in section 3.</li>
              <li><strong>Vibration</strong>: short haptic feedback while listening and when a verse is found.</li>
            </ul>

            <h3>6. Your choices and deleting data</h3>
            <div className="alert-box">
              <strong>How to delete your data:</strong><br/>
              Delete single history entries in <strong>Library</strong>, or all history in <strong>Settings &gt; Clear discovery history</strong>. Remove bookmarks and notes from the reader.<br/>
              Clearing the app's storage in Android settings, or uninstalling the app, permanently removes everything the app stored. You can revoke the microphone permission at any time in Android settings.
            </div>

            <h3>7. Children</h3>
            <p>The app is intended for a general audience and does not collect personal information from anyone, including children.</p>

            <h3>8. Security</h3>
            <p>All connections use HTTPS; unencrypted connections are disabled. Data on your device is protected by Android's app sandbox.</p>

            <h3>9. Changes to this policy</h3>
            <p>If the app's handling of data changes, we will update this page and its effective date before the change takes effect.</p>

            <h3>10. Contact</h3>
            <p>Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h2>Kebijakan Privasi - Quran Discovery</h2>
            <p className="meta">Berlaku sejak: 24 September 2026</p>
            <p><strong>Quran Discovery</strong> ("aplikasi", "kami") adalah aplikasi membaca Al-Quran dan pengenalan ayat untuk Android yang dikelola oleh BaskomLabs. Kebijakan ini menjelaskan apa yang dilakukan aplikasi terhadap informasi Anda.</p>
            <p><strong>Singkatnya:</strong> tanpa akun, tanpa iklan, tanpa analitik atau pelacakan. Audio mikrofon hanya diproses di HP Anda dan tidak pernah disimpan atau diunggah. Riwayat, tanda, dan catatan Anda tetap di perangkat.</p>

            <h3>1. Mikrofon dan audio</h3>
            <ul>
              <li>Mikrofon hanya digunakan setelah Anda memulainya: <strong>Cari ayat</strong>, <strong>Dengarkan sekitar</strong>, atau <strong>Uji input audio</strong>.</li>
              <li>Audio disimpan sementara di memori dan dianalisis <strong>di perangkat Anda</strong> oleh model suara offline. Audio tidak disimpan ke penyimpanan, tidak dicatat di log, dan tidak pernah dikirim ke kami atau pihak lain. Audio dihapus setelah analisis selesai.</li>
              <li><strong>Dengarkan sekitar</strong> tetap mendengar di latar belakang sebagai layanan latar depan dan selalu menampilkan notifikasi selama aktif. Anda dapat menghentikannya dari aplikasi atau notifikasi.</li>
              <li>Jika Anda memilih file audio atau video, aplikasi membaca paling banyak 30 detik pertama di memori untuk pengenalan. File tidak disalin atau diunggah.</li>
            </ul>

            <h3>2. Informasi yang disimpan di perangkat Anda</h3>
            <p>Data berikut hanya disimpan di penyimpanan pribadi aplikasi di HP Anda. Kami tidak dapat mengaksesnya, dan data ini dikecualikan dari cadangan cloud Android.</p>
            <ul>
              <li><strong>Riwayat pengenalan</strong>: referensi ayat yang ditemukan, waktu, dan sumber input (mikrofon atau file). Tidak ada audio atau transkrip yang disimpan.</li>
              <li><strong>Tanda (bookmark) dan catatan pribadi</strong> yang Anda buat.</li>
              <li><strong>Pengaturan</strong>: bahasa, tema, ukuran huruf Arab, pilihan tampilan, posisi terakhir membaca, dan jumlah jawaban "Apakah ini ayatnya?" Anda.</li>
              <li><strong>Konten yang diunduh</strong>: model pengenalan suara (jika Anda mengunduhnya) serta teks arti, transliterasi, dan tafsir yang tersimpan sementara (cache).</li>
            </ul>

            <h3>3. Koneksi internet</h3>
            <p>Aplikasi hanya terhubung ke internet untuk mengambil konten yang Anda minta. Permintaan tersebut hanya berisi hal yang diperlukan (misalnya nomor surat atau ayat). Kami tidak mengirim pengenal, riwayat, catatan, atau audio apa pun. Seperti permintaan web pada umumnya, layanan tersebut menerima alamat IP dan informasi teknis dasar Anda, yang diatur oleh kebijakan privasinya masing-masing.</p>
            <ul>
              <li><strong>GitHub</strong> (github.com): model pengenalan suara, hanya diunduh saat Anda menekan Unduh. Integritasnya diverifikasi di perangkat Anda.</li>
              <li><strong>Quran.com</strong> (api.quran.com, verses.quran.com): arti, transliterasi, dan tafsir berbahasa Inggris saat Anda membuka surat atau tafsir, serta audio bacaan saat Anda menekan putar.</li>
              <li><strong>equran.id</strong>: tafsir berbahasa Indonesia (Tafsir Kemenag RI) saat Anda membuka tafsir dalam bahasa Indonesia.</li>
            </ul>
            <p>Tautan seperti halaman sumber Tanzil, serta ayat yang Anda bagikan, dibuka di aplikasi lain (browser atau tujuan berbagi) sesuai kebijakan masing-masing.</p>

            <h3>4. Yang tidak kami lakukan</h3>
            <ul>
              <li>Tidak ada login atau akun, dan tidak ada iklan.</li>
              <li>Tidak ada SDK analitik, pelaporan crash, iklan, atau pelacakan.</li>
              <li>Tidak mengakses lokasi, kontak, foto, atau file lain selain file yang Anda pilih sendiri.</li>
              <li>Kami tidak menjual, menyewakan, atau membagikan data pribadi, dan memang tidak mengumpulkannya.</li>
            </ul>

            <h3>5. Izin</h3>
            <ul>
              <li><strong>Mikrofon</strong>: untuk mengenali ayat yang dibacakan, hanya atas permintaan Anda.</li>
              <li><strong>Notifikasi</strong>: kemajuan unduhan model dan status Dengarkan sekitar.</li>
              <li><strong>Layanan latar depan (mikrofon, sinkronisasi data)</strong>: agar Dengarkan sekitar dan unduhan model tetap berjalan dengan notifikasi yang terlihat.</li>
              <li><strong>Internet</strong>: untuk konten yang dijelaskan pada bagian 3.</li>
              <li><strong>Getar</strong>: umpan balik haptik singkat saat mendengar dan saat ayat ditemukan.</li>
            </ul>

            <h3>6. Pilihan Anda dan penghapusan data</h3>
            <div className="alert-box">
              <strong>Cara menghapus data Anda:</strong><br/>
              Hapus riwayat satu per satu di <strong>Koleksi</strong>, atau seluruh riwayat di <strong>Pengaturan &gt; Hapus riwayat penemuan</strong>. Hapus tanda dan catatan dari pembaca.<br/>
              Menghapus penyimpanan aplikasi di pengaturan Android, atau mencopot aplikasi, akan menghapus permanen semua data yang disimpan aplikasi. Izin mikrofon dapat dicabut kapan saja di pengaturan Android.
            </div>

            <h3>7. Anak-anak</h3>
            <p>Aplikasi ditujukan untuk pengguna umum dan tidak mengumpulkan informasi pribadi dari siapa pun, termasuk anak-anak.</p>

            <h3>8. Keamanan</h3>
            <p>Semua koneksi menggunakan HTTPS; koneksi tidak terenkripsi dinonaktifkan. Data di perangkat dilindungi oleh sandbox aplikasi Android.</p>

            <h3>9. Perubahan kebijakan</h3>
            <p>Jika penanganan data oleh aplikasi berubah, kami akan memperbarui halaman ini beserta tanggal berlakunya sebelum perubahan diterapkan.</p>

            <h3>10. Kontak</h3>
            <p>Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
          </div>
        </div>
      </section>
    );
  }

  if (app === 'Hadith Discovery') {
    return (
      <section className="active-view">
        <div className="glass-card document-card">
          <div className="card-header">
            <h2>Privacy Policy - Hadith Discovery</h2>
            <Link to="/" className="close-btn btn-secondary">Back to Home</Link>
          </div>
          <div className="document-content">
            <p className="meta">Effective Date: October 2, 2026 · <a href="#id">Bahasa Indonesia ↓</a></p>
            <p><strong>Hadith Discovery</strong> ("the app", "we", "our") is an Android app for checking where a hadith comes from, searching hadith and reading hadith books, operated by BaskomLabs. This policy explains what the app does with your information.</p>
            <p><strong>In short:</strong> no account, no ads and no analytics or tracking. The text you check or search and any speech you let it hear are processed only on your phone and are never sent anywhere. The only internet use is a one-time download of the Arabic speech package that you start yourself.</p>

            <h3>1. Text you check or search</h3>
            <ul>
              <li>Text you type, paste, share into the app (for example from a chat app) or send through the <strong>Check hadith</strong> text-selection menu is compared against the hadith collection bundled inside the app, <strong>on your device</strong>.</li>
              <li>This text and your search queries are held in memory only. They are not saved, not logged, and never sent to us or anyone else.</li>
            </ul>

            <h3>2. Microphone and speech</h3>
            <ul>
              <li>The microphone is used only after you tap <strong>Start listening</strong> in <strong>Listen and check</strong> on the Check tab, for at most 30 seconds or until you tap Done.</li>
              <li>The audio is kept in the phone's memory only while it is turned into text by a speech recognition model running <strong>on your device</strong>, then erased. It is never written to storage, logged or uploaded.</li>
              <li>The recognised text is placed in the check field and handled as described in section 1.</li>
            </ul>

            <h3>3. Information stored on your device</h3>
            <p>The app stores, in its private storage on your phone: your settings (language, theme, Arabic text size, source-detail display, daily reminder on/off and time), hadith you save and private notes you write, and the Arabic speech package if you download it. None of this is sent anywhere. The hadith collection, translations and explanations are read-only content shipped inside the app. Android backup is turned off for the app, so nothing is copied to cloud backup.</p>

            <h3>4. Internet and links</h3>
            <p>The app uses the internet for one thing only: when you tap <strong>Download package</strong> in Listen and check, it downloads the Arabic speech recognition model (about 88 MB) from a fixed GitHub release address and verifies it before use. The request contains no audio, text, account or app identifier; like any download, GitHub receives your IP address under its own privacy policy. The app makes no other network connections. Links you choose to open, such as a hadith's page on HadeethEnc.com or a data source, open in your browser under that site's own privacy policy.</p>

            <h3>5. What we do not do</h3>
            <ul>
              <li>No sign-in or account, and no advertising.</li>
              <li>No analytics, crash-reporting, advertising or tracking SDKs.</li>
              <li>No access to your location, contacts, photos or files.</li>
              <li>We do not sell, rent or share personal data, and we do not collect it in the first place.</li>
            </ul>

            <h3>6. Permissions</h3>
            <ul>
              <li><strong>Microphone</strong>: for Listen and check, on your request only. You can deny it and still use every other feature.</li>
              <li><strong>Internet</strong>: only for the speech package download you start.</li>
              <li><strong>Notifications</strong> and <strong>run at startup</strong>: for the optional daily hadith reminder you turn on in Settings, and to restore its alarm after a restart.</li>
            </ul>

            <h3>7. Your choices and deleting data</h3>
            <div className="alert-box">
              <strong>How to delete your data:</strong><br/>
              The app keeps no history of what you checked, searched or heard. You can remove saved hadith and notes in the app. Clearing the app's storage in Android settings, or uninstalling the app, removes your settings, saved hadith, notes and the speech package. You can revoke the microphone permission at any time in Android settings.
            </div>

            <h3>8. Children</h3>
            <p>The app is intended for a general audience and does not collect personal information from anyone, including children.</p>

            <h3>9. Changes to this policy</h3>
            <p>If the app's handling of data changes, we will update this page and its effective date before the change takes effect.</p>

            <h3>10. Contact</h3>
            <p>Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>

            <hr id="id" style={{ margin: '3rem 0', opacity: 0.2 }} />

            <h2>Kebijakan Privasi - Hadith Discovery</h2>
            <p className="meta">Berlaku sejak: 2 Oktober 2026</p>
            <p><strong>Hadith Discovery</strong> ("aplikasi", "kami") adalah aplikasi Android untuk memeriksa sumber hadis, mencari hadis, dan membaca kitab hadis yang dikelola oleh BaskomLabs. Kebijakan ini menjelaskan apa yang dilakukan aplikasi terhadap informasi Anda.</p>
            <p><strong>Singkatnya:</strong> tanpa akun, tanpa iklan, tanpa analitik atau pelacakan. Teks yang Anda cek atau cari dan suara yang Anda izinkan untuk didengar hanya diproses di HP Anda dan tidak pernah dikirim ke mana pun. Satu-satunya penggunaan internet adalah unduhan sekali paket suara Arab yang Anda mulai sendiri.</p>

            <h3>1. Teks yang Anda cek atau cari</h3>
            <ul>
              <li>Teks yang Anda ketik, tempel, bagikan ke aplikasi (misalnya dari aplikasi chat), atau kirim lewat menu seleksi teks <strong>Cek hadis</strong> dicocokkan dengan koleksi hadis yang sudah ada di dalam aplikasi, <strong>di perangkat Anda</strong>.</li>
              <li>Teks dan kata pencarian tersebut hanya disimpan sementara di memori. Tidak disimpan, tidak dicatat di log, dan tidak pernah dikirim ke kami atau pihak lain.</li>
            </ul>

            <h3>2. Mikrofon dan suara</h3>
            <ul>
              <li>Mikrofon hanya digunakan setelah Anda menekan <strong>Mulai dengarkan</strong> di <strong>Dengar dan cek</strong> pada tab Cek, paling lama 30 detik atau sampai Anda menekan Selesai.</li>
              <li>Audio hanya ada di memori HP selama diubah menjadi teks oleh model pengenal suara yang berjalan <strong>di perangkat Anda</strong>, lalu dihapus. Audio tidak pernah ditulis ke penyimpanan, dicatat di log, atau diunggah.</li>
              <li>Teks hasil pengenalan dimasukkan ke kolom cek dan diperlakukan seperti pada bagian 1.</li>
            </ul>

            <h3>3. Informasi yang disimpan di perangkat Anda</h3>
            <p>Aplikasi menyimpan di penyimpanan pribadinya di HP Anda: pengaturan (bahasa, tema, ukuran huruf Arab, tampilan keterangan sumber, pengingat harian dan jamnya), hadis yang Anda simpan dan catatan pribadi yang Anda tulis, serta paket suara Arab bila Anda mengunduhnya. Semua ini tidak dikirim ke mana pun. Koleksi hadis, terjemahan, dan penjelasan adalah konten baca-saja yang ikut di dalam aplikasi. Cadangan Android dimatikan untuk aplikasi ini, sehingga tidak ada yang tersalin ke cadangan cloud.</p>

            <h3>4. Internet dan tautan</h3>
            <p>Aplikasi memakai internet untuk satu hal saja: saat Anda menekan <strong>Unduh paket</strong> di Dengar dan cek, aplikasi mengunduh model pengenal suara Arab (sekitar 88 MB) dari alamat rilis GitHub yang tetap dan memverifikasinya sebelum dipakai. Permintaan itu tidak berisi audio, teks, akun, atau pengenal aplikasi; seperti unduhan lain, GitHub menerima alamat IP Anda sesuai kebijakan privasinya sendiri. Aplikasi tidak membuat koneksi jaringan lain. Tautan yang Anda pilih untuk dibuka, seperti halaman hadis di HadeethEnc.com atau sumber data, dibuka di browser Anda sesuai kebijakan privasi situs tersebut.</p>

            <h3>5. Yang tidak kami lakukan</h3>
            <ul>
              <li>Tidak ada login atau akun, dan tidak ada iklan.</li>
              <li>Tidak ada SDK analitik, pelaporan crash, iklan, atau pelacakan.</li>
              <li>Tidak mengakses lokasi, kontak, foto, atau file Anda.</li>
              <li>Kami tidak menjual, menyewakan, atau membagikan data pribadi, dan memang tidak mengumpulkannya.</li>
            </ul>

            <h3>6. Izin</h3>
            <ul>
              <li><strong>Mikrofon</strong>: untuk Dengar dan cek, hanya atas permintaan Anda. Anda bisa menolaknya dan tetap memakai semua fitur lain.</li>
              <li><strong>Internet</strong>: hanya untuk unduhan paket suara yang Anda mulai.</li>
              <li><strong>Notifikasi</strong> dan <strong>berjalan saat HP menyala</strong>: untuk pengingat hadis harian opsional yang Anda nyalakan di Pengaturan, dan memasang ulang alarmnya setelah HP dinyalakan ulang.</li>
            </ul>

            <h3>7. Pilihan Anda dan penghapusan data</h3>
            <div className="alert-box">
              <strong>Cara menghapus data Anda:</strong><br/>
              Aplikasi tidak menyimpan riwayat apa yang Anda cek, cari, atau dengar. Hadis tersimpan dan catatan bisa dihapus di aplikasi. Menghapus penyimpanan aplikasi di pengaturan Android, atau mencopot aplikasi, akan menghapus pengaturan, hadis tersimpan, catatan, dan paket suara. Izin mikrofon dapat dicabut kapan saja di pengaturan Android.
            </div>

            <h3>8. Anak-anak</h3>
            <p>Aplikasi ditujukan untuk pengguna umum dan tidak mengumpulkan informasi pribadi dari siapa pun, termasuk anak-anak.</p>

            <h3>9. Perubahan kebijakan</h3>
            <p>Jika penanganan data oleh aplikasi berubah, kami akan memperbarui halaman ini beserta tanggal berlakunya sebelum perubahan diterapkan.</p>

            <h3>10. Kontak</h3>
            <p>Email: <a href="mailto:baskomdevs@gmail.com">baskomdevs@gmail.com</a></p>
          </div>
        </div>
      </section>
    );
  }

  return null;
}

export default PrivacyPolicy;
