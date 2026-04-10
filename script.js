// Data Produk
const produks = [
  {
    id: 1,
    nama: "Pangsit Chilli Oil",
    deskripsi:
      "Pangsit ayam gurih yang disajikan dengan chilli oil pedas mantap khas rumahan. Sensasi pedas dan gurih yang bikin nagih!",
    harga: "Rp 10.000",
    gambar: "pangsit.jpeg",
  },
  {
    id: 2,
    nama: "Es Comel",
    deskripsi:
      "Perpaduan sempurna antara kelembutan dan kesegaran dengan berbagai pilihan topping lumer yang bikin harimu lebih manis.",
    harga: "Rp 8.000",
    gambar: "icecream.jpeg",
  },
  {
    id: 3,
    nama: "Gantungan Blindbox",
    deskripsi:
      "Coba keberuntunganmu! Dapatkan gantungan kunci lucu dan unik secara acak. Kumpulkan semuanya sekarang juga!",
    harga: "Rp 15.000",
    gambar: "ganci.jpeg",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  initKatalog();
  setupEventListeners();
});

function initKatalog() {
  const grid = document.getElementById("product-grid");
  const selectProduk = document.getElementById("pilihan-produk");

  grid.innerHTML = "";
  selectProduk.innerHTML = "";

  produks.forEach((produk, index) => {
    // Animasi delay based on index
    const delay = index * 0.15;

    // Render Katalog Card
    const card = document.createElement("div");
    card.className = "product-card glass fade-in-up";
    card.style.animationDelay = `${delay}s`;

    card.innerHTML = `
            <div class="card-img" style="background-image: url('${produk.gambar}'); background-size: cover; background-position: center;"></div>
            <div class="card-body">
                <h3 class="card-title">${produk.nama}</h3>
                <p class="card-desc">${produk.deskripsi}</p>
                <div class="card-price">${produk.harga}</div>
                <div class="card-actions">
                    <button onclick="bukaModal(${produk.id})" class="btn btn-secondary">
                        Detail
                    </button>
                    <button onclick="preorderWA('${produk.nama}')" class="btn btn-success">
                        <i class="fa-brands fa-whatsapp"></i> Pesan
                    </button>
                </div>
            </div>
        `;
    grid.appendChild(card);

    // Render Select Option Kasir
    const option = document.createElement("option");
    option.value = produk.nama;
    option.textContent = produk.nama;
    selectProduk.appendChild(option);
  });
}

function setupEventListeners() {
  // Navigasi Kasir
  document.getElementById("btn-kasir").addEventListener("click", bukaKasir);
  document
    .getElementById("btn-tutup-kasir")
    .addEventListener("click", tutupKasir);

  // Modal
  document
    .getElementById("btn-tutup-modal")
    .addEventListener("click", tutupModal);
  document.getElementById("produk-modal").addEventListener("click", (e) => {
    if (e.target.id === "produk-modal") tutupModal();
  });

  // Kasir Logic
  document
    .getElementById("btn-tambah-pesanan")
    .addEventListener("click", tambahPesanan);
}

// Fitur Modal Detail Produk
function bukaModal(id) {
  const produk = produks.find((p) => p.id === id);
  const modalContent = document.getElementById("modal-body");

  modalContent.innerHTML = `
        <div class="modal-body-content">
            <div class="modal-img" style="width:100%; height:250px; border-radius:var(--radius-lg); background-image:url('${produk.gambar}'); background-size:cover; background-position:center; margin-bottom: 24px;"></div>
            <h3 class="card-title">${produk.nama}</h3>
            <div class="card-price" style="font-size: 1.5rem; margin-bottom: 16px;">${produk.harga}</div>
            <p class="card-desc" style="font-size: 1rem; margin-bottom: 30px; -webkit-line-clamp: unset;">${produk.deskripsi}</p>
            <button onclick="preorderWA('${produk.nama}')" class="btn btn-success w-full" style="padding: 16px; font-size: 1.1rem;">
                <i class="fa-brands fa-whatsapp"></i> Pre-order Sekarang
            </button>
        </div>
    `;

  const modal = document.getElementById("produk-modal");
  modal.removeAttribute("hidden");

  // Mencegah scroll body
  document.body.style.overflow = "hidden";
}

function tutupModal() {
  document.getElementById("produk-modal").setAttribute("hidden", "true");
  document.body.style.overflow = "auto";
}

// Fitur Pre-order WhatsApp
function preorderWA(namaProduk) {
  const nomorWA = "6285772335013";
  const pesan = `Halo Kelompok 2 9B1! Kak, saya mau Pre-Order *${namaProduk}*. Apakah masih tersedia?`;
  const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

// Fitur Sistem Kasir dengan Password
function bukaKasir() {
  const password = prompt("Masukkan Security PIN Kasir:");
  if (password === "654321") {
    document.getElementById("katalog-view").setAttribute("hidden", "true");
    document.getElementById("kasir-view").removeAttribute("hidden");
    window.scrollTo(0, 0);
  } else if (password !== null) {
    alert("PIN Tidak Valid. Akses Ditolak.");
  }
}

function tutupKasir() {
  document.getElementById("kasir-view").setAttribute("hidden", "true");
  document.getElementById("katalog-view").removeAttribute("hidden");
  window.scrollTo(0, 0);
}

// Logika Riwayat Pesanan
function tambahPesanan() {
  const selector = document.getElementById("pilihan-produk");
  const nama = selector.value;
  const inputJumlah = document.getElementById("jumlah-produk");
  const jumlah = inputJumlah.value;

  if (!jumlah || jumlah < 1) {
    alert("Jumlah minimal 1!");
    return;
  }

  const waktu = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const riwayatTable = document.getElementById("riwayat-table");

  const tr = document.createElement("tr");
  tr.innerHTML = `
        <td><span style="background:var(--light); padding:6px 10px; border-radius:6px; font-size:0.85rem; font-weight:600; border: 1px solid var(--glass-border);">${waktu}</span></td>
        <td style="font-weight: 600; font-size: 1.05rem;">${nama}</td>
        <td><span style="background:rgba(99, 102, 241, 0.1); color:var(--primary); border: 1px solid rgba(99,102,241,0.2); padding:6px 14px; border-radius:100px; font-weight:700;">${jumlah}x</span></td>
    `;

  // Memasukkan di urutan teratas
  riwayatTable.insertBefore(tr, riwayatTable.firstChild);

  // Reset input jumlah
  inputJumlah.value = 1;

  // Animasi sukses pada tombol
  const btn = document.getElementById("btn-tambah-pesanan");
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i class="fa-solid fa-check"></i> Berhasil`;
  btn.classList.add("btn-success");
  btn.classList.remove("btn-primary");

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.classList.remove("btn-success");
    btn.classList.add("btn-primary");
  }, 1500);
}
