const destinationSource = "https://www.visitsukabumi.com/public/place";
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/curug-sawer-situ-gunung"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/jembatan-gantung-suspension-bridge"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/curug-cikaso"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/curug-cimarinjung"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/curug-sodong"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/pantai-citepus"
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
    sourceUrl: "https://www.visitsukabumi.com/public/place/pantai-ujung-genteng",
    coordinateSource: "https://jdihdprd.jabarprov.go.id/data/jdih/pdf/2019/Perda-No-5-Tahun-2019.pdf#page=143"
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

const state = {
  origin: null,
  selectedDestination: null,
  activeCategory: "all",
  activeCorridor: null,
  searchText: "",
  map: null,
  originMarker: null,
  destinationMarkers: new Map(),
  routeLayer: null,
  routeOptions: { fastest: null, shortest: null },
  activeRoute: "fastest",
  toastTimer: null,
  roadMetrics: new Map(),
  lastGeocodeRequest: 0
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("visible"), 3600);
}

function labelFor(value) { return displayNames[value] || value.replaceAll("-", " "); }

function haversineKm(a, b) {
  const rad = (degrees) => degrees * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const aa = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
}

function shortDistance(destination) {
  if (!state.origin) return "menunggu lokasi";
  return `±${Math.round(haversineKm(state.origin, destination))} km garis lurus`;
}

function cardTemplate(destination) {
  const distance = shortDistance(destination);
  const rating = destination.rating == null ? "—" : destination.rating.toFixed(1);
  const reviews = destination.reviewCount ? `${destination.reviewCount} ulasan` : "Belum ada ulasan";
  return `
    <article class="destination-card" data-id="${destination.id}">
      <div class="destination-photo">
        <img src="${destination.image}" alt="${escapeHtml(destination.imageAlt)}" loading="lazy" />
        <span class="photo-wash"></span>
        <span class="destination-tag">${escapeHtml(destination.type)}</span>
        <span class="distance-tag">${escapeHtml(distance)}</span>
      </div>
      <div class="destination-info">
        <div class="destination-kicker"><span>KORIDOR ${escapeHtml(destination.corridor.toUpperCase())}</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10.2c0 5.4-8 11-8 11s-8-5.6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>${escapeHtml(destination.district)}</span></div>
        <h3>${escapeHtml(destination.name)}</h3>
        <p>${escapeHtml(destination.description)}</p>
        <div class="destination-rating"><strong>★ ${rating}</strong><span>${reviews}</span><a href="${destination.sourceUrl}" target="_blank" rel="noopener noreferrer" aria-label="Ulasan dan sumber ${escapeHtml(destination.name)}">Sumber ↗</a></div>
        <div class="destination-footer"><span class="data-status">Kabupaten Sukabumi</span><div class="card-actions">
          <button class="icon-action" type="button" data-action="detail" data-id="${destination.id}" aria-label="Lihat detail ${escapeHtml(destination.name)}"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.2 16.2 4.2 4.2M11 8v.1m0 3v4"/></svg></button>
          <button class="icon-action" type="button" data-action="route" data-id="${destination.id}" aria-label="Lihat rute ke ${escapeHtml(destination.name)}"><svg viewBox="0 0 24 24"><path d="M6 19V7a2 2 0 1 1 2 2H6m12 6v2a2 2 0 1 1-2-2h2Zm0 0V9H8"/><circle cx="6" cy="19" r="1.5"/><circle cx="18" cy="7" r="1.5"/></svg></button>
        </div></div>
      </div>
    </article>`;
}

function currentDirectory() {
  const text = state.searchText.trim().toLocaleLowerCase("id");
  return destinations.filter((destination) => {
    const categoryMatch = state.activeCategory === "all" || destination.category.includes(state.activeCategory);
    const corridorMatch = !state.activeCorridor || destination.corridor === state.activeCorridor;
    const searchable = `${destination.name} ${destination.type} ${destination.district} ${destination.corridor} ${destination.description} ${destination.category.map(labelFor).join(" ")} ${destination.activity.map(labelFor).join(" ")}`;
    const textMatch = !text || searchable.toLocaleLowerCase("id").includes(text);
    return categoryMatch && corridorMatch && textMatch;
  });
}

function renderDestinations() {
  const list = currentDirectory();
  $("#directory-count").textContent = `${list.length} destinasi Kabupaten`;
  $("#destination-grid").innerHTML = list.length
    ? list.map(cardTemplate).join("")
    : `<div class="no-results"><strong>Belum ada destinasi yang cocok.</strong>Coba kata kunci atau kategori yang berbeda.</div>`;
}

function buildPreferenceControls() {
  const defaults = { category: ["pantai"], activity: ["panorama"], experience: ["pesisir"], amenities: [] };
  $("#preference-groups").innerHTML = preferenceGroups.map((group) => `
    <div class="preference-group">
      <div class="preference-group-label">${escapeHtml(group.label)}<small>Bobot ${Math.round(group.weight * 100)}%</small></div>
      <div class="preference-options">${group.options.map((option) => {
        const checked = defaults[group.key].includes(option) ? "checked" : "";
        return `<label class="preference-option"><input type="checkbox" name="${group.key}" value="${option}" ${checked}><span>${escapeHtml(labelFor(option))}</span></label>`;
      }).join("")}</div>
    </div>`).join("");
}

function readProfile() {
  return Object.fromEntries(preferenceGroups.map((group) => [group.key, $$( `input[name="${group.key}"]:checked`, $("#preference-groups")).map((input) => input.value)]));
}

function weightedCosine(profile, destination) {
  let dot = 0;
  let userNorm = 0;
  let destinationNorm = 0;
  for (const group of preferenceGroups) {
    const dimWeight = group.weight / group.options.length;
    const selected = new Set(profile[group.key] || []);
    const features = new Set(destination[group.key] || []);
    for (const feature of group.options) {
      const u = selected.has(feature) ? 1 : 0;
      const d = features.has(feature) ? 1 : 0;
      dot += dimWeight * u * d;
      userNorm += dimWeight * u * u;
      destinationNorm += dimWeight * d * d;
    }
  }
  if (!userNorm || !destinationNorm) return null;
  return dot / (Math.sqrt(userNorm) * Math.sqrt(destinationNorm));
}

function profileMatches(profile, destination) {
  const matches = [];
  for (const group of preferenceGroups) {
    const selected = profile[group.key] || [];
    const features = destination[group.key] || [];
    for (const feature of selected) if (features.includes(feature)) matches.push(labelFor(feature));
  }
  return [...new Set(matches)];
}

function getRoutingProfile() {
  const mode = $("#travel-mode").value;
  return mode === "walking" ? "foot" : mode;
}

async function fetchDistanceMatrix(origin, items, mode) {
  const profile = mode === "walking" ? "foot" : mode;
  const base = profile === "driving" ? "https://router.project-osrm.org" : `https://routing.openstreetmap.de/routed-${profile === "cycling" ? "bike" : "foot"}`;
  const coords = [origin, ...items].map((point) => `${point.lng},${point.lat}`).join(";");
  const url = `${base}/table/v1/driving/${coords}?sources=0&annotations=distance,duration`;
  const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error("Layanan peta sedang tidak dapat dihubungi.");
  const result = await response.json();
  if (result.code !== "Ok" || !result.distances?.[0] || !result.durations?.[0]) throw new Error("Estimasi jarak belum tersedia untuk titik tersebut.");
  return new Map(items.map((item, index) => [item.id, {
    distanceKm: result.distances[0][index + 1] == null ? null : result.distances[0][index + 1] / 1000,
    durationHours: result.durations[0][index + 1] == null ? null : result.durations[0][index + 1] / 3600
  }]));
}

function renderRecommendations(results, warning = "") {
  const target = $("#recommendation-results");
  $("#results-count").textContent = results.length ? `${results.length} DESTINASI DIURUTKAN` : "HASIL BELUM TERSEDIA";
  if (!results.length) {
    target.innerHTML = `<div class="empty-state"><div class="empty-illustration" aria-hidden="true"><span class="sun-disc"></span><span class="hill hill-one"></span><span class="hill hill-two"></span><span class="empty-path"></span></div><span class="empty-number">BELUM ADA YANG COCOK</span><h3>Coba ubah preferensi<br />atau batas perjalananmu.</h3><p>Filter biaya mengecualikan destinasi yang datanya belum diketahui. Coba longgarkan batas atau pilih kategori lain.</p></div>${warning ? `<p class="filter-warning">${escapeHtml(warning)}</p>` : ""}`;
    return;
  }
  const rows = results.slice(0, 4).map(({ destination, score, matches, metrics }) => `
    <article class="recommendation-item">
      <img src="${destination.image}" alt="${escapeHtml(destination.imageAlt)}" loading="lazy" />
      <div class="recommendation-main"><span>${escapeHtml(destination.corridor.toUpperCase())} · ${escapeHtml(destination.district)}</span><h4>${escapeHtml(destination.name)}</h4><p>Cocok: ${escapeHtml(matches.slice(0, 3).map(labelFor).join(", ") || "belum ada fitur yang sama")}${metrics?.distanceKm != null ? ` · ${metrics.distanceKm.toFixed(1)} km jalan` : ""}</p></div>
      <span class="score-pill" title="Weighted Cosine Similarity">${Math.round(score * 100)}%</span>
      <button class="result-route" type="button" data-action="route" data-id="${destination.id}">Lihat rute →</button>
    </article>`).join("");
  target.innerHTML = `${warning ? `<p class="filter-warning">${escapeHtml(warning)}</p>` : ""}<div class="recommendation-list">${rows}</div><p class="recommendation-explanation">Urutan memakai Weighted Cosine Similarity. Batas aktif diproses lebih dahulu. Persentase menunjukkan kemiripan vektor, bukan peluang keberhasilan perjalanan.</p>`;
}

async function makeRecommendations(event) {
  event?.preventDefault();
  const profile = readProfile();
  if (!Object.values(profile).some((values) => values.length)) {
    showToast("Pilih setidaknya satu minat untuk membuat rekomendasi.");
    return;
  }
  const budgetLimit = Number($("#budget-limit").value) || null;
  const maxDistance = Number($("#distance-limit").value) || null;
  const maxHours = Number($("#time-limit").value) || null;
  let metrics = new Map();
  let warning = "";
  if ((maxDistance || maxHours) && !state.origin) {
    $("#manual-origin").hidden = false;
    showToast("Tentukan lokasi awal agar batas jarak dan waktu bisa dihitung.");
    $("#origin-search").focus();
    return;
  }
  const button = $(".recommend-submit");
  button.disabled = true;
  button.innerHTML = "Menghitung kecocokan…";
  try {
    if ((maxDistance || maxHours) && state.origin) {
      metrics = await fetchDistanceMatrix(state.origin, destinations, getRoutingProfile());
      state.roadMetrics = metrics;
    }
  } catch (error) {
    button.disabled = false;
    button.innerHTML = 'Tampilkan rekomendasi <span aria-hidden="true">→</span>';
    showToast(`${error.message} Batas jarak/waktu tidak diterapkan.`);
    return;
  }
  const withScores = destinations.map((destination) => ({
    destination,
    score: weightedCosine(profile, destination),
    matches: profileMatches(profile, destination),
    metrics: metrics.get(destination.id) || null
  })).filter((item) => item.score !== null);
  let eligible = withScores.filter(({ destination, metrics: routeMetrics }) => {
    if (budgetLimit && (destination.price == null || destination.price > budgetLimit)) return false;
    if (maxDistance && (routeMetrics?.distanceKm == null || routeMetrics.distanceKm > maxDistance)) return false;
    if (maxHours && (routeMetrics?.durationHours == null || routeMetrics.durationHours > maxHours)) return false;
    return true;
  });
  if (budgetLimit && eligible.length < withScores.length) warning = "Sebagian destinasi tidak tampil karena informasi biaya belum terverifikasi.";
  if ((maxDistance || maxHours) && eligible.length < withScores.length) warning = "Hasil di luar batas jarak/waktu atau tanpa estimasi rute tidak ditampilkan.";
  eligible.sort((a, b) => b.score - a.score);
  renderRecommendations(eligible, warning);
  button.disabled = false;
  button.innerHTML = 'Tampilkan rekomendasi <span aria-hidden="true">→</span>';
  $("#recommendation-results").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function customIcon(kind) {
  const classes = kind === "origin" ? "map-marker map-marker-origin" : "map-marker map-marker-destination";
  const svg = kind === "origin"
    ? `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1.5v3m0 15v3m-10.5-10.5h3m15 0h3"/></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M20 10.2c0 5.4-8 11-8 11s-8-5.6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
  return L.divIcon({ className: "", html: `<span class="${classes}">${svg}</span>`, iconSize: [34, 42], iconAnchor: [17, 38], popupAnchor: [0, -35] });
}

function initMap() {
  if (!window.L) {
    $("#map").innerHTML = `<div class="map-fallback"><b>Peta interaktif memerlukan koneksi internet.</b><span>Pilih tombol Google Maps setelah menentukan asal dan destinasi.</span></div>`;
    return;
  }
  state.map = L.map("map", { scrollWheelZoom: false, zoomControl: false }).setView([-6.97, 106.58], 9);
  L.control.zoom({ position: "bottomright" }).addTo(state.map);
  L.tileLayer(mapTileUrl, {
    maxZoom: 18,
    attribution: mapTileAttribution
  }).addTo(state.map);
  for (const destination of destinations) {
    const marker = L.marker([destination.lat, destination.lng], { icon: customIcon("destination") }).addTo(state.map);
    marker.bindPopup(`<span class="map-popup-name">${escapeHtml(destination.name)}</span><span class="map-popup-hint">${escapeHtml(destination.corridor)} · ${escapeHtml(destination.district)}</span>`);
    marker.on("click", () => { state.selectedDestination = destination; updateRouteHeader(); });
    state.destinationMarkers.set(destination.id, marker);
  }
  state.map.on("click", (event) => {
    setOrigin(event.latlng.lat, event.latlng.lng, "Titik pilihan di peta");
    showToast("Titik awal diperbarui. Pilih destinasi untuk menghitung rute.");
  });
  setTimeout(() => state.map.invalidateSize(), 100);
}

function updateOriginLabels() {
  const status = $("#origin-status");
  const detail = $("#origin-detail");
  const header = $("#header-location-label");
  const route = $("#route-origin-label");
  if (!state.origin) {
    status.textContent = "Tentukan titik awal";
    detail.textContent = "Gunakan lokasi perangkat atau cari lokasi manual.";
    header.textContent = "Gunakan lokasi";
    route.textContent = "Titik awal belum ditentukan.";
    return;
  }
  const name = state.origin.label || "Lokasi dipilih";
  status.textContent = name;
  detail.textContent = `${state.origin.lat.toFixed(4)}, ${state.origin.lng.toFixed(4)} · sementara`;
  header.textContent = "Lokasi aktif";
  route.textContent = name;
  renderDestinations();
}

function setOrigin(lat, lng, label) {
  state.origin = { lat: Number(lat), lng: Number(lng), label };
  state.roadMetrics = new Map();
  $("#manual-origin").hidden = true;
  updateOriginLabels();
  if (state.map) {
    if (state.originMarker) state.map.removeLayer(state.originMarker);
    state.originMarker = L.marker([state.origin.lat, state.origin.lng], { icon: customIcon("origin") }).addTo(state.map);
    state.originMarker.bindPopup(`<span class="map-popup-name">Titik awal</span><span class="map-popup-hint">${escapeHtml(label)}</span>`);
    state.map.setView([state.origin.lat, state.origin.lng], Math.max(state.map.getZoom(), 10));
  }
  if (state.selectedDestination) calculateRoute(state.selectedDestination);
}

function requestLocation({ automatic = false } = {}) {
  if (!navigator.geolocation || !window.isSecureContext) {
    $("#manual-origin").hidden = false;
    updateOriginLabels();
    showToast(!window.isSecureContext
      ? "Akses lokasi memerlukan HTTPS. Cari titik awal manual atau klik peta."
      : "Browser tidak mendukung lokasi. Cari titik awal manual atau klik peta.");
    return;
  }
  if (automatic) {
    $("#origin-status").textContent = "Meminta izin lokasi…";
    $("#origin-detail").textContent = "Izinkan akses browser atau pilih titik awal manual.";
  }
  showToast(automatic ? "Izinkan akses lokasi di browser untuk menghitung jarak dan rute." : "Meminta izin lokasi dari browser…");
  navigator.geolocation.getCurrentPosition((position) => {
    const { latitude, longitude } = position.coords;
    setOrigin(latitude, longitude, "Lokasi perangkat");
    $("#manual-origin").hidden = true;
    if (state.map && state.selectedDestination) fitRouteBounds(state.selectedDestination);
    showToast("Lokasi aktif untuk sesi ini dan tidak disimpan.");
  }, (error) => {
    $("#manual-origin").hidden = false;
    updateOriginLabels();
    const message = error.code === error.PERMISSION_DENIED
      ? "Izin lokasi ditolak. Cari titik awal manual atau klik pada peta."
      : "Lokasi tidak berhasil ditemukan. Cari titik awal manual atau klik pada peta.";
    showToast(message);
  }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
}

async function searchManualOrigin() {
  const query = $("#origin-search").value.trim();
  if (query.length < 3) { showToast("Masukkan nama tempat atau kecamatan yang lebih lengkap."); return; }
  const button = $("#origin-search-button");
  button.disabled = true;
  button.textContent = "Mencari…";
  try {
    const delay = Math.max(0, 1100 - (Date.now() - state.lastGeocodeRequest));
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    state.lastGeocodeRequest = Date.now();
    const params = new URLSearchParams({ q: `${query}, Sukabumi, Indonesia`, format: "jsonv2", limit: "1", countrycodes: "id" });
    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, { headers: { Accept: "application/json", "Accept-Language": "id" }, signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Pencarian lokasi gagal.");
    const results = await response.json();
    if (!results.length) throw new Error("Lokasi tidak ditemukan. Coba nama tempat yang lebih spesifik.");
    setOrigin(Number(results[0].lat), Number(results[0].lon), results[0].display_name.split(",").slice(0, 2).join(","));
    $("#manual-origin").hidden = true;
    showToast("Titik awal manual diperbarui.");
  } catch (error) {
    showToast(error.message || "Pencarian lokasi belum tersedia.");
  } finally {
    button.disabled = false;
    button.textContent = "Cari titik";
  }
}

function updateRouteHeader() {
  $("#route-destination-title").textContent = state.selectedDestination?.name || "Pilih destinasi";
  $("#route-origin-label").textContent = state.origin?.label || "Titik awal belum ditentukan.";
}

function fitRouteBounds(destination) {
  if (!state.map || !state.origin || !destination) return;
  const bounds = L.latLngBounds([[state.origin.lat, state.origin.lng], [destination.lat, destination.lng]]).pad(.16);
  state.map.fitBounds(bounds, { maxZoom: 11 });
}

function drawRouteOnMap(route, kind = "fastest") {
  if (!state.map || !route?.geometry?.coordinates) return;
  if (state.routeLayer) state.map.removeLayer(state.routeLayer);
  const latlngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
  state.routeLayer = L.polyline(latlngs, {
    color: kind === "shortest" ? "#d59842" : "#28795a",
    weight: 5,
    opacity: .92,
    lineCap: "round",
    lineJoin: "round"
  }).addTo(state.map);
  fitRouteBounds(state.selectedDestination);
}

function selectRouteVariant(kind) {
  const route = state.routeOptions[kind];
  if (!route) {
    showToast("Hitung rute terlebih dahulu untuk melihat pilihan ini.");
    return;
  }
  state.activeRoute = kind;
  drawRouteOnMap(route, kind);
  for (const choice of $$("[data-route-choice]")) {
    const selected = choice.dataset.routeChoice === kind;
    choice.classList.toggle("route-choice-active", selected);
    choice.setAttribute("aria-pressed", String(selected));
  }
}

async function selectDestination(destination) {
  state.selectedDestination = destination;
  state.routeOptions = { fastest: null, shortest: null };
  state.activeRoute = "fastest";
  updateRouteHeader();
  $("#route-destination-title").textContent = destination.name;
  $("#fastest-summary").textContent = "Menghitung estimasi…";
  $("#fastest-detail").textContent = "Meminta pilihan jalan ke layanan routing.";
  $("#shortest-summary").textContent = "Menghitung estimasi…";
  $("#shortest-detail").textContent = "Mencari jarak jalan terpendek yang tersedia.";
  $("#fastest-choice").classList.remove("route-choice-active");
  $("#shortest-choice").classList.remove("route-choice-active");
  $("#fastest-choice").setAttribute("aria-pressed", "false");
  $("#shortest-choice").setAttribute("aria-pressed", "false");
  $("#route-caveat").textContent = "Estimasi jalan dapat berubah mengikuti kondisi dan waktu perjalanan.";
  const mapsLink = $("#google-maps-link");
  mapsLink.classList.add("disabled");
  mapsLink.setAttribute("aria-disabled", "true");
  if (state.routeLayer && state.map) { state.map.removeLayer(state.routeLayer); state.routeLayer = null; }
  if (state.map) {
    state.destinationMarkers.get(destination.id)?.openPopup();
    if (state.origin) fitRouteBounds(destination);
    else state.map.setView([destination.lat, destination.lng], 11);
  }
  $("#jelajah").scrollIntoView({ behavior: "smooth", block: "start" });
  if (!state.origin) {
    $("#fastest-summary").textContent = "Tentukan titik awal";
    $("#fastest-detail").textContent = "Aktifkan lokasi, cari titik awal, atau klik peta.";
    $("#shortest-summary").textContent = "Tentukan titik awal";
    $("#shortest-detail").textContent = "Jarak terpendek akan dibandingkan dari pilihan jalan.";
    $("#manual-origin").hidden = false;
    showToast("Pilih titik awal agar rute dapat dihitung.");
    return;
  }
  await calculateRoute(destination);
}

async function calculateRoute(destination = state.selectedDestination) {
  if (!state.origin || !destination) {
    showToast("Pilih titik awal dan destinasi terlebih dahulu.");
    return;
  }
  const mode = $("#route-mode").value;
  const profile = mode === "walking" ? "foot" : mode;
  const base = profile === "driving" ? "https://router.project-osrm.org" : `https://routing.openstreetmap.de/routed-${profile === "cycling" ? "bike" : "foot"}`;
  const coordinates = `${state.origin.lng},${state.origin.lat};${destination.lng},${destination.lat}`;
  const url = `${base}/route/v1/driving/${coordinates}?alternatives=true&overview=full&geometries=geojson&steps=false`;
  $("#fastest-summary").textContent = "Menghitung estimasi…";
  try {
    const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(18000) });
    if (!response.ok) throw new Error("Layanan rute sementara tidak tersedia.");
    const result = await response.json();
    if (result.code !== "Ok" || !result.routes?.length) throw new Error("Tidak ada rute jalan untuk titik yang dipilih.");
    const routes = result.routes;
    const fastest = [...routes].sort((a, b) => a.duration - b.duration)[0];
    const shortest = [...routes].sort((a, b) => a.distance - b.distance)[0];
    state.routeOptions = { fastest, shortest };
    state.activeRoute = "fastest";
    const format = (route) => {
      const minutes = Math.round(route.duration / 60);
      return `${minutes >= 60 ? `${Math.floor(minutes / 60)} jam ` : ""}${minutes % 60} mnt · ${(route.distance / 1000).toFixed(1)} km`;
    };
    $("#fastest-summary").textContent = format(fastest);
    $("#shortest-summary").textContent = format(shortest);
    $("#fastest-detail").textContent = `${routes.length} alternatif dari layanan · berdasarkan ${mode === "driving" ? "mobil/motor" : mode === "cycling" ? "sepeda" : "jalan kaki"}`;
    $("#shortest-detail").textContent = routes.length > 1
      ? `Jarak jalan paling pendek dari ${routes.length} alternatif yang disediakan.`
      : "Layanan hanya menyediakan satu jalur alternatif.";
    $("#fastest-choice").classList.add("route-choice-active");
    $("#fastest-choice").setAttribute("aria-pressed", "true");
    $("#route-caveat").textContent = "Estimasi berbasis jaringan jalan OpenStreetMap. Jalur terpendek dipilih dari alternatif yang tersedia; hasil bukan kondisi lalu lintas atau jaminan keselamatan.";
    drawRouteOnMap(fastest, "fastest");
    state.roadMetrics.set(destination.id, { distanceKm: fastest.distance / 1000, durationHours: fastest.duration / 3600 });
    const googleMode = mode === "cycling" ? "bicycling" : mode === "walking" ? "walking" : "driving";
    const query = new URLSearchParams({ api: "1", origin: `${state.origin.lat},${state.origin.lng}`, destination: `${destination.lat},${destination.lng}`, travelmode: googleMode });
    const link = $("#google-maps-link");
    link.href = `https://www.google.com/maps/dir/?${query.toString()}`;
    link.classList.remove("disabled");
    link.setAttribute("aria-disabled", "false");
  } catch (error) {
    $("#fastest-summary").textContent = "Estimasi belum tersedia";
    $("#fastest-detail").textContent = error.message || "Coba lagi atau lanjutkan ke Google Maps.";
    $("#shortest-summary").textContent = "Estimasi belum tersedia";
    $("#shortest-detail").textContent = "Tidak ada alternatif rute untuk dibandingkan.";
    $("#route-caveat").textContent = "Jika layanan peta tidak merespons, navigasi dapat tetap dibuka di Google Maps.";
    const googleMode = mode === "cycling" ? "bicycling" : mode === "walking" ? "walking" : "driving";
    const query = new URLSearchParams({ api: "1", origin: `${state.origin.lat},${state.origin.lng}`, destination: `${destination.lat},${destination.lng}`, travelmode: googleMode });
    const link = $("#google-maps-link");
    link.href = `https://www.google.com/maps/dir/?${query.toString()}`;
    link.classList.remove("disabled");
    link.setAttribute("aria-disabled", "false");
    showToast(error.message || "Rute belum bisa dihitung.");
  }
}

function showDestinationDetail(destination) {
  const dialog = $("#destination-dialog");
  const rating = destination.rating == null ? "Belum ada rating" : `★ ${destination.rating.toFixed(1)} / 5`;
  const reviews = destination.reviewCount ? `${destination.reviewCount} ulasan` : "Belum ada ulasan";
  $("#dialog-content").innerHTML = `
    <img class="dialog-image" src="${destination.image}" alt="${escapeHtml(destination.imageAlt)}" />
    <div class="dialog-body">
      <span class="eyebrow">KORIDOR ${escapeHtml(destination.corridor.toUpperCase())} · ${escapeHtml(destination.district.toUpperCase())}</span>
      <h2>${escapeHtml(destination.name)}</h2>
      <p>${escapeHtml(destination.description)}</p>
      <div class="dialog-address"><strong>Alamat</strong><br />${escapeHtml(destination.address)}</div>
      <div class="dialog-meta"><span>${rating}</span><span>${reviews}</span></div>
      <div class="dialog-review"><strong>Ringkasan ulasan pengunjung</strong><p>${escapeHtml(destination.reviewSummary)}</p></div>
      <div class="dialog-facts">
        <div class="dialog-fact"><small>Kategori</small><strong>${escapeHtml(destination.category.map(labelFor).join(" · "))}</strong></div>
        <div class="dialog-fact"><small>Aktivitas contoh</small><strong>${escapeHtml(destination.activity.map(labelFor).join(" · "))}</strong></div>
        <div class="dialog-fact"><small>Jam kunjungan</small><strong>${escapeHtml(destination.hours || "Periksa ke pengelola")}</strong></div>
        <div class="dialog-fact"><small>Tiket masuk</small><strong>${escapeHtml(destination.priceText || "Periksa ke pengelola")}</strong></div>
        <div class="dialog-fact"><small>Titik peta untuk estimasi rute</small><strong>${destination.lat.toFixed(5)}, ${destination.lng.toFixed(5)}</strong></div>
      </div>
      <a class="dialog-source" href="${destination.sourceUrl || destinationSource}" target="_blank" rel="noopener noreferrer">Lihat foto, informasi, dan ulasan di Visit Sukabumi ↗</a>
      ${destination.coordinateSource ? `<a class="dialog-source coordinate-source" href="${destination.coordinateSource}" target="_blank" rel="noopener noreferrer">Sumber titik koordinat ↗</a>` : ""}
      <div class="dialog-actions"><button class="button button-green" data-action="route" data-id="${destination.id}" type="button">Lihat rute <span aria-hidden="true">↗</span></button><button class="button button-outline" id="dialog-dismiss" type="button">Tutup</button></div>
    </div>`;
  dialog.showModal();
  $("#dialog-dismiss").addEventListener("click", () => dialog.close(), { once: true });
  $("#dialog-content [data-action='route']").addEventListener("click", () => dialog.close(), { once: true });
}

function bindEvents() {
  $("#header-location").addEventListener("click", requestLocation);
  $("#hero-location").addEventListener("click", () => {
    requestLocation();
    $("#rekomendasi").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#set-location").addEventListener("click", () => {
    $("#manual-origin").hidden = !$("#manual-origin").hidden;
    if (!$("#manual-origin").hidden) $("#origin-search").focus();
  });
  $("#map-location").addEventListener("click", requestLocation);
  $$("[data-route-choice]").forEach((choice) => {
    choice.addEventListener("click", () => selectRouteVariant(choice.dataset.routeChoice));
    choice.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectRouteVariant(choice.dataset.routeChoice);
      }
    });
  });
  $("#origin-search-button").addEventListener("click", searchManualOrigin);
  $("#origin-search").addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); searchManualOrigin(); } });
  $("#preference-form").addEventListener("submit", makeRecommendations);
  $("#route-mode").addEventListener("change", () => { if (state.selectedDestination && state.origin) calculateRoute(); });
  $("#travel-mode").addEventListener("change", () => { state.roadMetrics.clear(); });
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    state.searchText = $("#site-search").value;
    const category = $("#search-category").value;
    state.activeCategory = category;
    state.activeCorridor = null;
    $$(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.filter === category));
    renderDestinations();
    $("#destination-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#category-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.activeCategory = button.dataset.filter;
    state.activeCorridor = null;
    $$(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip === button));
    $("#search-category").value = state.activeCategory;
    renderDestinations();
  });
  $$(".corridor-card").forEach((card) => card.addEventListener("click", () => {
    state.searchText = "";
    $("#site-search").value = "";
    state.activeCategory = "all";
    state.activeCorridor = card.dataset.corridor;
    $$(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.filter === "all"));
    renderDestinations();
  }));
  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (action) {
      const destination = destinations.find((item) => item.id === action.dataset.id);
      if (!destination) return;
      if (action.dataset.action === "detail") showDestinationDetail(destination);
      if (action.dataset.action === "route") selectDestination(destination);
    }
  });
  $("#dialog-close").addEventListener("click", () => $("#destination-dialog").close());
  $("#destination-dialog").addEventListener("click", (event) => {
    const dialog = event.currentTarget;
    if (event.target === dialog) dialog.close();
  });
  $("#about-link").addEventListener("click", (event) => {
    event.preventDefault();
    $("#tentang-kami").showModal();
  });
  $("#about-close").addEventListener("click", () => $("#tentang-kami").close());
  $("#about-dismiss").addEventListener("click", () => $("#tentang-kami").close());
  $("#tentang-kami").addEventListener("click", (event) => {
    const dialog = event.currentTarget;
    if (event.target === dialog) dialog.close();
  });
  $("#menu-toggle").addEventListener("click", (event) => {
    const nav = $(".main-nav");
    const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
    nav.classList.toggle("open", !expanded);
    event.currentTarget.setAttribute("aria-expanded", String(!expanded));
    event.currentTarget.setAttribute("aria-label", expanded ? "Buka navigasi" : "Tutup navigasi");
  });
  $$(".main-nav a").forEach((link) => link.addEventListener("click", () => {
    $(".main-nav").classList.remove("open");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
  }));
  $("#distance-limit").addEventListener("change", (event) => { $("#distance-value").textContent = event.target.value ? `${event.target.value} km` : "Tidak dibatasi"; });
  $("#time-limit").addEventListener("change", (event) => { $("#time-value").textContent = event.target.value ? `${event.target.value} jam` : "Tidak dibatasi"; });
}

function handleImageFallback() {
  document.addEventListener("error", (event) => {
    if (event.target instanceof HTMLImageElement) {
      event.target.dataset.failed = "true";
      event.target.removeAttribute("src");
    }
  }, true);
}

buildPreferenceControls();
renderDestinations();
initMap();
bindEvents();
handleImageFallback();
requestLocation({ automatic: true });
