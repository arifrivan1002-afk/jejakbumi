const mapTileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const mapTileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>';

const destinations = [
  {
    id: "curug-sawer", name: "Curug Sawer – Situ Gunung", type: "Curug · Hutan", corridor: "Utara", district: "Kadudampit",
    category: ["pegunungan", "curug"], activity: ["trekking", "panorama", "foto"],
    experience: ["hutan", "air-terjun", "petualangan", "alam"], amenities: ["parkir", "toilet", "kuliner"],
    address: "Kawasan Wisata Situ Gunung, Desa Sukamanis, Kecamatan Kadudampit, Kabupaten Sukabumi, Jawa Barat",
    description: "Air terjun di kawasan Situ Gunung yang dikelilingi hutan pegunungan. Jalur menuju curug melewati lingkungan alam yang sejuk dan aliran sungai berbatu.",
    lat: -6.8335, lng: 106.9248, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "07.00–17.00 WIB",
    rating: 4.3, reviewCount: 81, reviewSummary: "Ulasan menyoroti udara sejuk, area yang bersih, dan pemandangan alam. Periksa cuaca sebelum menempuh jalur.",
    image: "https://www.visitsukabumi.com/storage/places/01M25G57A27QZBG2TEMJ6V10B6.jpg", imageAlt: "Foto Curug Sawer di kawasan Situ Gunung",
  },
  {
    id: "jembatan-gantung", name: "Jembatan Gantung Situ Gunung", type: "Petualangan · Hutan", corridor: "Utara", district: "Kadudampit",
    category: ["pegunungan", "petualangan"], activity: ["trekking", "panorama", "foto"],
    experience: ["hutan", "keluarga", "petualangan", "alam"], amenities: ["parkir", "toilet", "musala", "kuliner"],
    address: "Jl. Kadudampit, Desa Gede Pangrango, Kecamatan Kadudampit, Kabupaten Sukabumi, Jawa Barat 43153",
    description: "Jembatan gantung di kawasan Taman Wisata Alam Situ Gunung, membentang di atas kanopi hutan dan terhubung dengan jalur menuju Curug Sawer serta Danau Situ Gunung.",
    lat: -6.83659212, lng: 106.92782368, price: null, priceText: "Belum tercantum; periksa sumber", hours: "Periksa jam kunjungan ke pengelola",
    rating: null, reviewCount: 0, reviewSummary: "Belum ada ulasan pengunjung yang tercatat pada halaman sumber.",
    image: "https://www.visitsukabumi.com/storage/places/01M27JP3DXHR2PENJ2DMR54K1Y.jpg", imageAlt: "Foto Jembatan Gantung Suspension Bridge Situ Gunung",
  },
  {
    id: "curug-cikaso", name: "Curug Cikaso", type: "Curug · Alam", corridor: "Selatan", district: "Cibitung",
    category: ["curug"], activity: ["trekking", "panorama", "foto"],
    experience: ["air-terjun", "hutan", "petualangan", "alam"], amenities: ["parkir", "musala"],
    address: "Desa Ciniti, Kecamatan Cibitung, Kabupaten Sukabumi, Jawa Barat",
    description: "Tiga aliran air terjun jatuh berdampingan ke kolam alami di antara tebing dan pepohonan, di wilayah Sukabumi Selatan.",
    lat: -7.36015, lng: 106.61868, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "06.00–17.00 WIB",
    rating: 4.4, reviewCount: 87, reviewSummary: "Pengunjung banyak mengapresiasi suasana hijau dan air terjunnya. Sebagian ulasan menyarankan berhati-hati di jalur saat musim hujan.",
    image: "https://www.visitsukabumi.com/storage/places/01M25GNWF2J92J10FQKN8CFQNG.png", imageAlt: "Foto Curug Cikaso di Kecamatan Cibitung",
  },
  {
    id: "curug-cimarinjung", name: "Curug Cimarinjung", type: "Curug · Geopark", corridor: "Selatan", district: "Ciemas",
    category: ["curug", "geopark"], activity: ["trekking", "panorama", "foto"],
    experience: ["air-terjun", "geopark", "petualangan", "alam"], amenities: [],
    address: "Desa Ciwaru, Kecamatan Ciemas, Kawasan Geopark Ciletuh, Kabupaten Sukabumi, Jawa Barat",
    description: "Air terjun di kawasan Geopark Ciletuh dengan tebing batu, vegetasi hijau, dan lanskap perbukitan.",
    lat: -7.1687, lng: 106.4965, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "07.00–17.00 WIB",
    rating: 4.4, reviewCount: 82, reviewSummary: "Ulasan memuji pemandangan dan suasana alam. Beberapa pengunjung mengingatkan akses bisa licin serta fasilitas umum perlu diperiksa.",
    image: "https://www.visitsukabumi.com/storage/places/01M25GK6SMVSC1K9A3KF8PZ8AD.webp", imageAlt: "Foto Curug Cimarinjung di Geopark Ciletuh",
  },
  {
    id: "curug-sodong", name: "Curug Sodong", type: "Curug · Geopark", corridor: "Selatan", district: "Ciemas",
    category: ["curug", "geopark"], activity: ["trekking", "panorama", "foto"],
    experience: ["air-terjun", "geopark", "petualangan", "alam"], amenities: ["parkir"],
    address: "Desa Ciwaru, Kecamatan Ciemas, Kawasan Geopark Ciletuh, Kabupaten Sukabumi, Jawa Barat",
    description: "Air terjun berdebit deras di antara tebing batu pada kawasan Ciletuh-Palabuhanratu UNESCO Global Geopark.",
    lat: -7.1755, lng: 106.5025, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "07.00–17.00 WIB",
    rating: 4.6, reviewCount: 81, reviewSummary: "Pengunjung menyukai suasana sejuk dan panorama curug. Gunakan alas kaki yang tidak licin dan cek kondisi cuaca.",
    image: "https://www.visitsukabumi.com/storage/places/01M25GG4VZG7YGG3WZHNTT6FHJ.webp", imageAlt: "Foto Curug Sodong di Kecamatan Ciemas",
  },
  {
    id: "pantai-citepus", name: "Pantai Citepus", type: "Pantai · Pesisir", corridor: "Selatan", district: "Palabuhanratu",
    category: ["pantai"], activity: ["panorama", "foto"],
    experience: ["pesisir", "keluarga", "alam"], amenities: ["parkir", "kuliner"],
    address: "Jl. Raya Cisolok–Pelabuhanratu No. 16, Citepus, Kecamatan Palabuhanratu, Kabupaten Sukabumi, Jawa Barat 43364",
    description: "Pantai terbuka di pesisir Palabuhanratu dengan hamparan laut, suasana masyarakat pesisir, dan pemandangan sore.",
    lat: -6.96881914, lng: 106.51851727, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "Buka 24 jam menurut sumber",
    rating: 4.4, reviewCount: 75, reviewSummary: "Ulasan menyoroti pemandangan dan spot foto. Ada catatan tentang jalan masuk berlubang dan suasana yang lebih padat saat akhir pekan.",
    image: "https://www.visitsukabumi.com/storage/places/01M25F6K7CFB6Q6B2MQ7RTZHP0.jpg", imageAlt: "Foto Pantai Citepus di pesisir Palabuhanratu",
  },
  {
    id: "pantai-ujung-genteng", name: "Pantai Ujung Genteng", type: "Pantai · Konservasi", corridor: "Selatan", district: "Ciracap",
    category: ["pantai"], activity: ["panorama", "konservasi", "foto"],
    experience: ["pesisir", "keluarga", "alam"], amenities: ["parkir", "kuliner"],
    address: "Kecamatan Ciracap, Kabupaten Sukabumi, Jawa Barat",
    description: "Pesisir selatan yang menghadap Samudra Hindia, dengan pantai berpasir dan akses ke kawasan konservasi penyu Pangumbahan.",
    lat: -7.38160194, lng: 106.4037025, price: 0, priceText: "Gratis menurut sumber; konfirmasi kembali", hours: "Setiap hari menurut sumber",
    rating: 4.2, reviewCount: 78, reviewSummary: "Wisatawan mengapresiasi bentang pantai dan suasana alam. Beberapa ulasan menyarankan memperhatikan kepadatan pengunjung dan petunjuk akses.",
    image: "https://www.visitsukabumi.com/storage/places/01M25VZVQ3DJJFJFCF6GSF6746.webp", imageAlt: "Foto Pantai Ujung Genteng di Kecamatan Ciracap",
  }
];

const preferenceGroups = [
  { key: "category", label: "Kategori wisata", weight: 0.35, options: ["pantai", "curug", "pegunungan", "geopark", "petualangan", "danau", "budaya"] },
  { key: "activity", label: "Aktivitas", weight: 0.30, options: ["trekking", "panorama", "berkemah", "arung-jeram", "selancar", "konservasi", "foto"] },
  { key: "experience", label: "Pengalaman", weight: 0.20, options: ["pesisir", "air-terjun", "hutan", "pegunungan", "geopark", "keluarga", "petualangan", "alam"] },
  { key: "amenities", label: "Fasilitas", weight: 0.15, options: ["toilet", "musala", "parkir", "kuliner", "ramah-anak"] }
];

const displayNames = {
  pantai: "Pantai", curug: "Curug", pegunungan: "Pegunungan", geopark: "Geopark", petualangan: "Petualangan",
  danau: "Danau", budaya: "Budaya", trekking: "Trekking", panorama: "Panorama", berkemah: "Berkemah",
  "arung-jeram": "Arung jeram", selancar: "Selancar", konservasi: "Konservasi", foto: "Fotografi",
  pesisir: "Pesisir", "air-terjun": "Air terjun", hutan: "Hutan", keluarga: "Keluarga", alam: "Alam",
  toilet: "Toilet", musala: "Musala", parkir: "Parkir", kuliner: "Kuliner", "ramah-anak": "Ramah anak"
};


const state = { origin: null, selectedDestination: null, activeCategory: "all", activeCorridor: null, searchText: "", map: null, originMarker: null, destinationMarkers: new Map(), routeLayer: null, routeOptions: { fastest: null, shortest: null }, activeRoute: "fastest", toastTimer: null };
const $ = (selector, root) => (root || document).querySelector(selector);
const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[ch]); }
function showToast(message) { const el = $("#toast"); if (!el) return; el.textContent = message; el.classList.add("visible"); clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => el.classList.remove("visible"), 3600); }
function labelFor(value) { return displayNames[value] || String(value).replaceAll("-", " "); }
function renderChrome() {
  const page = document.body.dataset.page || "home";
  const nav = [{ key: "home", href: "index.html", label: "Beranda" }, { key: "wisata", href: "wisata.html", label: "Wisata" }, { key: "rekomendasi", href: "rekomendasi.html", label: "Rekomendasi" }, { key: "rute", href: "rute.html", label: "Rute" }];
  const navHtml = nav.map((item) => '<a class="nav-link' + (page === item.key || (page === "detail" && item.key === "wisata") ? " active" : "") + '" href="' + item.href + '">' + item.label + '</a>').join("");
  const header = $("#site-header");
  if (header) header.innerHTML = '<div class="announcement"><span class="announcement-dot" aria-hidden="true"></span><span>Ruang jelajah baru untuk setiap sudut Kabupaten Sukabumi</span><a href="rute.html">Mulai menjelajah <span aria-hidden="true">↗</span></a></div><header class="site-header"><div class="shell nav-shell"><a class="brand" href="index.html" aria-label="JEJAKBUMI, beranda"><span class="brand-mark"><img src="./assets/jejakbumi-icon.svg" alt="" width="39" height="39" /></span><span class="brand-word">JEJAK<span>BUMI</span></span></a><nav class="main-nav" aria-label="Navigasi utama">' + navHtml + '</nav><button class="button button-outline location-nav" id="header-location" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10.2c0 5.4-8 11-8 11s-8-5.6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg><span id="header-location-label">Gunakan lokasi</span></button><button class="menu-toggle" id="menu-toggle" aria-label="Buka navigasi" aria-expanded="false" type="button"><span></span><span></span></button></div></header>';
  const footer = $("#site-footer");
  if (footer) footer.innerHTML = '<footer class="site-footer"><div class="shell footer-main"><div class="footer-brand-block"><a class="brand brand-footer" href="index.html" aria-label="JEJAKBUMI, beranda"><span class="brand-mark"><img src="./assets/jejakbumi-icon.svg" alt="" width="39" height="39" /></span><span class="brand-word">JEJAK<span>BUMI</span></span></a><p>Temukan destinasi. Pilih jalur.<br />Nikmati perjalanan.</p></div><div class="footer-links"><div><span>JELAJAHI</span><a href="wisata.html">Direktori wisata</a><a href="rekomendasi.html">Rekomendasi</a><a href="rute.html">Peta &amp; rute</a></div><div><span>SUMBER &amp; CATATAN</span><a href="https://www.visitsukabumi.com/public/place" target="_blank" rel="noopener noreferrer">Visit Sukabumi ↗</a><a href="tentang.html">Tentang Kami</a></div></div></div><div class="shell footer-bottom"><span>© 2026 JEJAKBUMI · Rancang bangun sistem rekomendasi wisata</span><span>Dibuat untuk menjelajah Kabupaten Sukabumi dengan lebih terarah.</span></div></footer>';
}
function haversineKm(a, b) { const rad = (x) => x * Math.PI / 180; const dLat = rad(b.lat - a.lat); const dLng = rad(b.lng - a.lng); const aa = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa)); }
function shortDistance(destination) { return state.origin ? "±" + Math.round(haversineKm(state.origin, destination)) + " km garis lurus" : "menunggu lokasi"; }
function cardTemplate(destination) {
  const rating = destination.rating == null ? "—" : destination.rating.toFixed(1);
  const reviews = destination.reviewCount ? destination.reviewCount + " ulasan" : "Belum ada ulasan";
  return '<article class="destination-card" data-id="' + destination.id + '"><div class="destination-photo"><img src="' + escapeHtml(destination.image) + '" alt="' + escapeHtml(destination.imageAlt) + '" loading="lazy" /><span class="photo-wash"></span><span class="destination-tag">' + escapeHtml(destination.type) + '</span><span class="distance-tag">' + escapeHtml(shortDistance(destination)) + '</span></div><div class="destination-info"><div class="destination-kicker"><span>KORIDOR ' + escapeHtml(destination.corridor.toUpperCase()) + '</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10.2c0 5.4-8 11-8 11s-8-5.6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>' + escapeHtml(destination.district) + '</span></div><h3>' + escapeHtml(destination.name) + '</h3><p>' + escapeHtml(destination.description) + '</p><div class="destination-rating"><strong>★ ' + rating + '</strong><span>' + reviews + '</span></div><div class="destination-footer"><span class="data-status">Kabupaten Sukabumi</span><div class="card-actions"><a class="icon-action" href="detail.html?id=' + encodeURIComponent(destination.id) + '" aria-label="Lihat detail ' + escapeHtml(destination.name) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.2 16.2 4.2 4.2M11 8v.1m0 3v4"/></svg></a><a class="icon-action" href="rute.html?dest=' + encodeURIComponent(destination.id) + '" aria-label="Lihat rute ke ' + escapeHtml(destination.name) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19V7a2 2 0 1 1 2 2H6m12 6v2a2 2 0 1 1-2-2h2Zm0 0V9H8"/><circle cx="6" cy="19" r="1.5"/><circle cx="18" cy="7" r="1.5"/></svg></a></div></div></div></article>';
}
function currentDirectory() {
  const text = state.searchText.trim().toLocaleLowerCase("id");
  return destinations.filter((destination) => {
    const categoryMatch = state.activeCategory === "all" || destination.category.includes(state.activeCategory);
    const corridorMatch = !state.activeCorridor || destination.corridor === state.activeCorridor;
    const searchable = [destination.name, destination.type, destination.district, destination.corridor, destination.description].concat(destination.category.map(labelFor), destination.activity.map(labelFor)).join(" ").toLocaleLowerCase("id");
    return categoryMatch && corridorMatch && (!text || searchable.includes(text));
  });
}
function renderDestinations() {
  const grid = $("#destination-grid"); if (!grid) return;
  const list = currentDirectory(), count = $("#directory-count");
  if (count) count.textContent = list.length + " destinasi Kabupaten";
  grid.innerHTML = list.length ? list.map(cardTemplate).join("") : '<div class="no-results"><strong>Belum ada destinasi yang cocok.</strong>Coba kata kunci atau kategori yang berbeda.</div>';
}
function setDirectoryFromQuery() {
  const params = new URLSearchParams(location.search);
  state.searchText = params.get("q") || ""; state.activeCategory = params.get("kategori") || "all"; state.activeCorridor = params.get("koridor") || null;
  const search = $("#site-search"); if (search) search.value = state.searchText;
  const category = $("#search-category"); if (category) category.value = state.activeCategory;
  $$(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.filter === state.activeCategory));
}
function initDirectory() {
  if (!$("#destination-grid")) return;
  setDirectoryFromQuery(); renderDestinations();
  const form = $("#search-form");
  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault(); state.searchText = ($("#site-search").value || "").trim(); state.activeCategory = $("#search-category").value || "all"; state.activeCorridor = null; renderDestinations();
    const url = new URL(location.href); url.searchParams.set("q", state.searchText); url.searchParams.set("kategori", state.activeCategory); url.searchParams.delete("koridor"); history.replaceState({}, "", url);
  });
  const filters = $("#category-filters");
  if (filters) filters.addEventListener("click", (event) => { const chip = event.target.closest("[data-filter]"); if (!chip) return; state.activeCategory = chip.dataset.filter; state.activeCorridor = null; $$(".filter-chip").forEach((item) => item.classList.toggle("selected", item === chip)); const select = $("#search-category"); if (select) select.value = state.activeCategory; renderDestinations(); });
}
function renderDetailPage() {
  const mount = $("#destination-detail"); if (!mount) return;
  const id = new URLSearchParams(location.search).get("id"), destination = destinations.find((item) => item.id === id);
  if (!destination) { mount.innerHTML = '<div class="no-results"><h1>Wisata tidak ditemukan</h1><p>Pilih destinasi dari direktori wisata Kabupaten Sukabumi.</p><a class="button button-green" href="wisata.html">Kembali ke direktori</a></div>'; return; }
  const rating = destination.rating == null ? "Belum ada rating" : "★ " + destination.rating.toFixed(1) + " / 5", reviews = destination.reviewCount ? destination.reviewCount + " ulasan" : "Belum ada ulasan";
  mount.innerHTML = '<a class="back-link" href="wisata.html">← Kembali ke direktori</a><article class="detail-layout"><div class="detail-photo"><img src="' + escapeHtml(destination.image) + '" alt="' + escapeHtml(destination.imageAlt) + '" /><span class="destination-tag">' + escapeHtml(destination.type) + '</span></div><div class="detail-copy"><span class="eyebrow">KORIDOR ' + escapeHtml(destination.corridor.toUpperCase()) + ' · ' + escapeHtml(destination.district.toUpperCase()) + '</span><h1>' + escapeHtml(destination.name) + '</h1><div class="dialog-meta"><span>' + rating + '</span><span>' + reviews + '</span></div><p class="detail-description">' + escapeHtml(destination.description) + '</p><div class="dialog-address"><strong>Alamat</strong><br />' + escapeHtml(destination.address) + '</div><div class="dialog-review"><strong>Ringkasan ulasan pengunjung</strong><p>' + escapeHtml(destination.reviewSummary) + '</p></div><div class="dialog-facts"><div class="dialog-fact"><small>Jam kunjungan</small><strong>' + escapeHtml(destination.hours || "Periksa ke pengelola") + '</strong></div><div class="dialog-fact"><small>Tiket masuk</small><strong>' + escapeHtml(destination.priceText || "Periksa ke pengelola") + '</strong></div><div class="dialog-fact"><small>Titik peta untuk estimasi</small><strong>' + destination.lat.toFixed(5) + ", " + destination.lng.toFixed(5) + '</strong></div></div><div class="detail-actions"><a class="button button-green" href="rute.html?dest=' + encodeURIComponent(destination.id) + '">Lihat rute <span aria-hidden="true">↗</span></a><a class="button button-outline" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=' + destination.lat + "," + destination.lng + '">Buka Google Maps ↗</a></div></div></article>';
}
function buildPreferenceControls() {
  const mount = $("#preference-groups"); if (!mount) return;
  const defaults = { category: ["pantai"], activity: ["panorama"], experience: ["pesisir"], amenities: [] };
  mount.innerHTML = preferenceGroups.map((group) => '<div class="preference-group"><div class="preference-group-label">' + escapeHtml(group.label) + '<small>Bobot ' + Math.round(group.weight * 100) + '%</small></div><div class="preference-options">' + group.options.map((option) => '<label class="preference-option"><input type="checkbox" name="' + group.key + '" value="' + option + '" ' + (defaults[group.key].includes(option) ? "checked" : "") + '><span>' + escapeHtml(labelFor(option)) + '</span></label>').join("") + '</div></div>').join("");
}
function readProfile() { return Object.fromEntries(preferenceGroups.map((group) => [group.key, $$('input[name="' + group.key + '"]:checked', $("#preference-groups")).map((input) => input.value)])); }
function weightedCosine(profile, destination) {
  let dot = 0, userNorm = 0, destinationNorm = 0;
  for (const group of preferenceGroups) {
    const weight = group.weight / group.options.length, selected = new Set(profile[group.key] || []), features = new Set(destination[group.key] || []);
    for (const option of group.options) { const a = selected.has(option) ? 1 : 0, b = features.has(option) ? 1 : 0; dot += weight * a * b; userNorm += weight * a * a; destinationNorm += weight * b * b; }
  }
  return !userNorm || !destinationNorm ? 0 : dot / (Math.sqrt(userNorm) * Math.sqrt(destinationNorm));
}
function renderRecommendations(rows, note) {
  const mount = $("#recommendation-results"), count = $("#results-count"); if (!mount) return;
  if (count) count.textContent = rows.length + " DESTINASI";
  const cards = rows.map((row, index) => '<article class="recommendation-card"><span class="recommend-rank">' + String(index + 1).padStart(2, "0") + '</span><div><span class="eyebrow">' + escapeHtml(row.destination.type) + ' · KECOCOKAN ' + Math.round(row.score * 100) + '%</span><h3>' + escapeHtml(row.destination.name) + '</h3><p>' + escapeHtml(row.destination.district) + ' · ' + escapeHtml(row.destination.description) + '</p></div><a class="button button-outline" href="detail.html?id=' + encodeURIComponent(row.destination.id) + '">Detail ↗</a><a class="button button-green" href="rute.html?dest=' + encodeURIComponent(row.destination.id) + '">Rute ↗</a></article>').join("");
  mount.innerHTML = (note ? '<p class="recommend-warning">' + escapeHtml(note) + '</p>' : "") + (rows.length ? '<div class="recommendation-list">' + cards + '</div>' : '<div class="no-results"><strong>Tidak ada destinasi yang cocok dengan batas yang dipilih.</strong>Longgarkan batas atau ubah minat perjalanan.</div>');
}
async function fetchRoadMetrics(origin, items, mode) {
  const profile = mode === "walking" ? "foot" : mode, base = profile === "driving" ? "https://router.project-osrm.org" : "https://routing.openstreetmap.de/routed-" + (profile === "cycling" ? "bike" : "foot");
  const coords = [origin].concat(items).map((point) => point.lng + "," + point.lat).join(";");
  const response = await fetch(base + "/table/v1/driving/" + coords + "?sources=0&annotations=distance,duration", { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error("Layanan estimasi jarak sedang tidak tersedia.");
  const result = await response.json(); if (result.code !== "Ok") throw new Error("Layanan tidak menemukan jarak jalan."); return result;
}
async function makeRecommendations(event) {
  event.preventDefault();
  const profile = readProfile(); if (!Object.values(profile).some((items) => items.length)) { showToast("Pilih minimal satu minat perjalanan."); return; }
  const budget = Number($("#budget-limit").value || 0), distance = Number($("#distance-limit").value || 0), hours = Number($("#time-limit").value || 0), mode = $("#travel-mode").value;
  let rows = destinations.filter((item) => !budget || item.price == null || item.price <= budget).map((destination) => ({ destination, score: weightedCosine(profile, destination), distance: null, duration: null }));
  let note = "";
  if ((distance || hours) && !state.origin) { showToast("Batas jarak dan waktu memerlukan titik awal. Izinkan lokasi atau cari titik awal."); return; }
  if (state.origin && (distance || hours)) {
    try { const matrix = await fetchRoadMetrics(state.origin, rows.map((row) => row.destination), mode); rows = rows.map((row, index) => ({ ...row, distance: matrix.distances[0][index + 1] / 1000, duration: matrix.durations[0][index + 1] / 3600 })).filter((row) => Number.isFinite(row.distance) && Number.isFinite(row.duration)); }
    catch (error) { note = error.message; showToast(note); return; }
  }
  rows = rows.filter((row) => (!distance || row.distance <= distance) && (!hours || (row.duration != null && row.duration <= hours))).sort((a, b) => b.score - a.score);
  renderRecommendations(rows, note);
}
function setOrigin(lat, lng, label) {
  state.origin = { lat, lng, label };
  const status = $("#origin-status"); if (status) status.textContent = label;
  const detail = $("#origin-detail"); if (detail) detail.textContent = lat.toFixed(5) + ", " + lng.toFixed(5) + " · hanya selama sesi ini";
  const routeOrigin = $("#route-origin-label"); if (routeOrigin) routeOrigin.textContent = "Dari " + label;
  const headerLabel = $("#header-location-label"); if (headerLabel) headerLabel.textContent = "Lokasi aktif";
  if (state.map && window.L) { if (state.originMarker) state.map.removeLayer(state.originMarker); state.originMarker = L.marker([lat, lng]).addTo(state.map).bindPopup("Titik awal: " + escapeHtml(label)); state.map.setView([lat, lng], Math.max(state.map.getZoom(), 9)); }
  renderDestinations(); if (state.selectedDestination) calculateRoute(state.selectedDestination);
}
function requestLocation(options) {
  const automatic = !!(options && options.automatic);
  if (!navigator.geolocation || !window.isSecureContext) { const manual = $("#manual-origin"); if (manual) manual.hidden = false; showToast(!window.isSecureContext ? "Akses lokasi memerlukan HTTPS. Cari titik awal manual." : "Browser tidak mendukung lokasi. Cari titik awal manual."); return; }
  if (automatic) { const status = $("#origin-status"); if (status) status.textContent = "Meminta izin lokasi…"; }
  showToast("Izinkan akses lokasi di browser untuk menghitung jarak dan rute.");
  navigator.geolocation.getCurrentPosition((position) => setOrigin(position.coords.latitude, position.coords.longitude, "Lokasi perangkat"), () => {
    const manual = $("#manual-origin"); if (manual) manual.hidden = false;
    const status = $("#origin-status"); if (status) status.textContent = "Lokasi tidak tersedia";
    const detail = $("#origin-detail"); if (detail) detail.textContent = "Cari titik awal manual untuk memakai batas jarak dan rute.";
    showToast("Izin lokasi ditolak atau lokasi tidak ditemukan. Anda dapat mencari titik awal manual.");
  }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
}
async function searchManualOrigin() {
  const input = $("#origin-search"); if (!input || input.value.trim().length < 3) { showToast("Masukkan nama lokasi dengan lebih lengkap."); return; }
  const button = $("#origin-search-button"); if (button) { button.disabled = true; button.textContent = "Mencari…"; }
  try {
    const params = new URLSearchParams({ q: input.value.trim() + ", Sukabumi, Indonesia", format: "jsonv2", limit: "1", countrycodes: "id" });
    const response = await fetch("https://nominatim.openstreetmap.org/search?" + params, { headers: { Accept: "application/json", "Accept-Language": "id" }, signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Pencarian lokasi gagal.");
    const found = await response.json(); if (!found.length) throw new Error("Lokasi tidak ditemukan. Coba nama tempat lebih spesifik.");
    setOrigin(Number(found[0].lat), Number(found[0].lon), found[0].display_name.split(",").slice(0, 2).join(","));
    const manual = $("#manual-origin"); if (manual) manual.hidden = true;
  } catch (error) { showToast(error.message || "Lokasi tidak dapat dicari."); }
  finally { if (button) { button.disabled = false; button.textContent = "Cari titik"; } }
}
function customIcon(kind) {
  const cls = kind === "origin" ? "map-pin map-pin-origin" : "map-pin map-pin-destination";
  return L.divIcon({ className: "", html: '<span class="' + cls + '"></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
}
function initMap() {
  const mount = $("#map"); if (!mount || !window.L) return;
  state.map = L.map(mount, { scrollWheelZoom: false }).setView([-7.1, 106.6], 9);
  L.tileLayer(mapTileUrl, { maxZoom: 19, attribution: mapTileAttribution }).addTo(state.map);
  destinations.forEach((destination) => {
    const marker = L.marker([destination.lat, destination.lng], { icon: customIcon("destination") }).addTo(state.map).bindPopup('<strong>' + escapeHtml(destination.name) + '</strong><br /><a href="detail.html?id=' + encodeURIComponent(destination.id) + '">Lihat detail</a><br /><a href="rute.html?dest=' + encodeURIComponent(destination.id) + '">Lihat rute</a>');
    state.destinationMarkers.set(destination.id, marker);
  });
}
function updateRouteHeader(destination) { const title = $("#route-destination-title"); if (title) title.textContent = destination ? destination.name : "Pilih destinasi"; }
function drawRoute(route, kind) {
  if (!state.map || !window.L) return;
  if (state.routeLayer) state.map.removeLayer(state.routeLayer);
  state.routeLayer = L.geoJSON(route.geometry, { style: { color: kind === "shortest" ? "#d79b40" : "#165c45", weight: 5, opacity: .85 } }).addTo(state.map);
  const bounds = state.routeLayer.getBounds(); if (state.originMarker) bounds.extend(state.originMarker.getLatLng()); state.map.fitBounds(bounds, { padding: [30, 30] });
}
function selectRouteVariant(kind) {
  const route = state.routeOptions[kind]; if (!route) return;
  state.activeRoute = kind; drawRoute(route, kind);
  ["fastest", "shortest"].forEach((name) => { const card = $("#" + name + "-choice"); if (card) { card.classList.toggle("route-choice-active", name === kind); card.setAttribute("aria-pressed", String(name === kind)); } });
}
async function calculateRoute(destination) {
  if (!destination || !state.origin) { showToast("Tentukan titik awal dan destinasi terlebih dahulu."); return; }
  const mode = $("#route-mode") ? $("#route-mode").value : "driving", profile = mode === "walking" ? "foot" : mode, base = profile === "driving" ? "https://router.project-osrm.org" : "https://routing.openstreetmap.de/routed-" + (profile === "cycling" ? "bike" : "foot");
  const coords = state.origin.lng + "," + state.origin.lat + ";" + destination.lng + "," + destination.lat;
  const url = base + "/route/v1/driving/" + coords + "?alternatives=true&overview=full&geometries=geojson&steps=false";
  const fastestText = $("#fastest-summary"); if (fastestText) fastestText.textContent = "Menghitung estimasi…";
  try {
    const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(18000) });
    if (!response.ok) throw new Error("Layanan rute sementara tidak tersedia.");
    const result = await response.json(); if (result.code !== "Ok" || !result.routes || !result.routes.length) throw new Error("Rute jalan tidak ditemukan.");
    const routes = result.routes, fastest = routes.slice().sort((a, b) => a.duration - b.duration)[0], shortest = routes.slice().sort((a, b) => a.distance - b.distance)[0];
    state.routeOptions = { fastest, shortest };
    const format = (route) => { const mins = Math.round(route.duration / 60); return (mins >= 60 ? Math.floor(mins / 60) + " jam " : "") + (mins % 60) + " mnt · " + (route.distance / 1000).toFixed(1) + " km"; };
    if ($("#fastest-summary")) $("#fastest-summary").textContent = format(fastest);
    if ($("#shortest-summary")) $("#shortest-summary").textContent = format(shortest);
    if ($("#fastest-detail")) $("#fastest-detail").textContent = routes.length + " alternatif dari layanan routing publik.";
    if ($("#shortest-detail")) $("#shortest-detail").textContent = routes.length > 1 ? "Jarak jalan paling pendek dari " + routes.length + " alternatif." : "Layanan hanya menyediakan satu jalur alternatif.";
    const caveat = $("#route-caveat"); if (caveat) caveat.textContent = "Estimasi mengikuti data jaringan jalan OpenStreetMap, bukan lalu lintas langsung atau jaminan keselamatan.";
    selectRouteVariant("fastest");
    const googleMode = mode === "cycling" ? "bicycling" : mode === "walking" ? "walking" : "driving", query = new URLSearchParams({ api: "1", origin: state.origin.lat + "," + state.origin.lng, destination: destination.lat + "," + destination.lng, travelmode: googleMode });
    const link = $("#google-maps-link"); if (link) { link.href = "https://www.google.com/maps/dir/?" + query; link.classList.remove("disabled"); link.setAttribute("aria-disabled", "false"); }
  } catch (error) { if ($("#fastest-summary")) $("#fastest-summary").textContent = "Estimasi belum tersedia"; if ($("#fastest-detail")) $("#fastest-detail").textContent = error.message; showToast(error.message || "Rute belum dapat dihitung."); }
}
function selectDestination(destination) {
  state.selectedDestination = destination; updateRouteHeader(destination);
  const marker = state.destinationMarkers.get(destination.id); if (state.map && marker) { state.map.setView(marker.getLatLng(), Math.max(state.map.getZoom(), 11)); marker.openPopup(); }
  if (state.origin) calculateRoute(destination); else { const manual = $("#manual-origin"); if (manual) manual.hidden = false; showToast("Pilih titik awal untuk menghitung rute."); }
}
function initRoutePage() {
  if (!$("#map")) return;
  initMap();
  const params = new URLSearchParams(location.search), id = params.get("dest"), destination = destinations.find((item) => item.id === id);
  if (destination) selectDestination(destination);
  const mode = $("#route-mode"); if (mode) mode.addEventListener("change", () => { if (state.selectedDestination && state.origin) calculateRoute(state.selectedDestination); });
  $$(".route-choice[data-route-choice]").forEach((card) => { card.addEventListener("click", () => selectRouteVariant(card.dataset.routeChoice)); card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") selectRouteVariant(card.dataset.routeChoice); }); });
}
function handleImages() {
  document.addEventListener("error", (event) => { if (event.target instanceof HTMLImageElement) { event.target.dataset.failed = "true"; event.target.removeAttribute("src"); } }, true);
}
function bindCommonEvents() {
  const menu = $("#menu-toggle"), nav = $(".main-nav");
  if (menu && nav) menu.addEventListener("click", () => { const expanded = menu.getAttribute("aria-expanded") === "true"; nav.classList.toggle("open", !expanded); menu.setAttribute("aria-expanded", String(!expanded)); menu.setAttribute("aria-label", expanded ? "Buka navigasi" : "Tutup navigasi"); });
  $$(".main-nav a").forEach((link) => link.addEventListener("click", () => { if (nav) nav.classList.remove("open"); if (menu) menu.setAttribute("aria-expanded", "false"); }));
  const locationButton = $("#header-location"); if (locationButton) locationButton.addEventListener("click", () => requestLocation());
  const setLocation = $("#set-location"); if (setLocation) setLocation.addEventListener("click", () => { const manual = $("#manual-origin"); if (manual) { manual.hidden = !manual.hidden; if (!manual.hidden) $("#origin-search").focus(); } else requestLocation(); });
  const mapLocation = $("#map-location"); if (mapLocation) mapLocation.addEventListener("click", () => requestLocation());
  const originButton = $("#origin-search-button"); if (originButton) originButton.addEventListener("click", searchManualOrigin);
  const originInput = $("#origin-search"); if (originInput) originInput.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); searchManualOrigin(); } });
  const homeSearch = $("#search-form");
  if (homeSearch && !$("#destination-grid")) homeSearch.addEventListener("submit", (event) => { event.preventDefault(); const params = new URLSearchParams(); params.set("q", ($("#site-search").value || "").trim()); params.set("kategori", $("#search-category").value || "all"); location.href = "wisata.html?" + params.toString(); });
  const preferenceForm = $("#preference-form"); if (preferenceForm) preferenceForm.addEventListener("submit", makeRecommendations);
  const distance = $("#distance-limit"); if (distance) distance.addEventListener("change", (event) => { const label = $("#distance-value"); if (label) label.textContent = event.target.value ? event.target.value + " km" : "Tidak dibatasi"; });
  const time = $("#time-limit"); if (time) time.addEventListener("change", (event) => { const label = $("#time-value"); if (label) label.textContent = event.target.value ? event.target.value + " jam" : "Tidak dibatasi"; });
}
renderChrome();
handleImages();
bindCommonEvents();
initDirectory();
buildPreferenceControls();
initRoutePage();
renderDetailPage();
requestLocation({ automatic: true });
