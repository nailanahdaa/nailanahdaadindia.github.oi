// Fungsi untuk ganti konten dinamis
function loadPage(page) {
  const content = document.getElementById("content");
  const sections = document.querySelectorAll(".section");

  // Sembunyikan semua section HTML (home/gallery)
  sections.forEach(s => s.classList.remove("active"));

  if (page === "about") {
    content.innerHTML = `
      <section class="section active">
        <h2>Tentang Kami</h2>
        <p><strong>Seni dan Kreativitas</strong> berdiri sejak tahun 2020 dengan tujuan mengembangkan potensi seni lokal Indonesia.</p>
        <p>Kami berfokus pada edukasi, pameran karya, serta penjualan produk-produk kreatif yang bernilai seni tinggi.</p>
      </section>
    `;
  } 
  else if (page === "product") {
    content.innerHTML = `
      <section class="section active">
        <h2>Produk Kreatif</h2>
        <ul>
          <li>Lukisan Abstrak - Rp 150.000</li>
          <li>Kerajinan Tanah Liat - Rp 80.000</li>
          <li>Anyaman kayu - Rp 100.000</li>
          <li>Kaligrafi Kayu - Rp 300.000</li>
        </ul>
      </section>
    `;
  } 
  else if (page === "registration") {
    content.innerHTML = `
      <section class="section active">
        <h2>Formulir Registrasi</h2>
        <form onsubmit="return registerUser(event)">
          <label>Nama Lengkap:</label>
          <input type="text" id="name" required>

          <label>Email:</label>
          <input type="email" id="email" required>

          <label>Pesan atau Komentar:</label>
          <textarea id="message" rows="4" required></textarea>

          <button type="submit">Kirim</button>
        </form>
        <p id="regResult"></p>
      </section>
    `;
  } 
  else if (page === "contact") {
    content.innerHTML = `
      <section class="section active">
        <h2>Hubungi Kami</h2>
        <p><strong>Email:</strong> senikreatif.id@gmail.com</p>
        <p><strong>Instagram:</strong> @senikreatif.id</p>
        <p><strong>Alamat:</strong> Jl. Imajinasi No. 45, Jakarta</p>
        <p><strong>Telepon:</strong> +62 812 3456 7890</p>
      </section>
    `;
  }
}

// Fungsi untuk menampilkan section HTML (home/gallery)
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Jam real-time (waktu Jakarta)
function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta" });
  clock.textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

// Fungsi kirim form registrasi
function registerUser(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  document.getElementById("regResult").innerHTML =
    `<p>Terima kasih, <strong>${name}</strong>! Data kamu sudah kami terima.<br>Email: ${email}<br>Pesan: ${message}</p>`;
}
