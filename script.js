const translations = {
  id: {
    nav_projects: "Repository", nav_stack: "Stack", nav_about: "Tentang", nav_contact: "Kontak",
    hero_eyebrow: "Android • Kotlin • Termux • Open Source",
    hero_title: "Arfoxcode membangun tool Android kecil yang tajam dan berguna.",
    hero_desc: "Tempat untuk menjelajahi seluruh repository publik Arfoxcode, mulai dari aplikasi Android hingga eksperimen open source.",
    hero_github: "Lihat GitHub", hero_projects: "Jelajahi Repository",
    profile_desc: "Developer yang suka membangun aplikasi utilitas, logging, otomasi, dan reader lokal.",
    projects_eyebrow: "Open source", projects_title: "Semua repository publik",
    projects_note: "Daftar ini diambil langsung dari GitHub dan diperbarui otomatis saat halaman dibuka.",
    repo_loading: "Memuat repository publik...", repo_search_label: "Cari repository",
    repo_search_placeholder: "Cari nama atau deskripsi repository...",
    repo_count: "{count} repository publik ditemukan", repo_empty: "Tidak ada repository yang cocok dengan pencarianmu.",
    repo_no_description: "Belum ada deskripsi untuk repository ini.",
    repo_open: "Lihat repository di GitHub", repo_fork: "Fork", repo_archived: "Diarsipkan",
    repo_stars: "bintang", repo_error: "Daftar repository gagal dimuat dari GitHub. Coba muat ulang halaman atau buka profil GitHub.",
    stack_eyebrow: "Stack", stack_title: "Teknologi yang sering dipakai",
    about_eyebrow: "Tentang", about_title: "Sederhana dulu, berkembang nanti.",
    about_desc: "Halaman ini menjadi pusat portofolio Arfoxcode. Daftar repository publik ditarik langsung dari GitHub API agar proyek baru ikut tampil tanpa perlu mengedit daftar secara manual.",
    contact_title: "Kontak & Link", contact_desc: "Temukan proyek, kode, dan update lain di sini.",
    footer_prefix: "©", footer_text: "Dibuat sederhana, karena portfolio tidak perlu memakai jas dan dasi."
  },
  en: {
    nav_projects: "Repositories", nav_stack: "Stack", nav_about: "About", nav_contact: "Contact",
    hero_eyebrow: "Android • Kotlin • Termux • Open Source",
    hero_title: "Arfoxcode builds small, sharp, and useful Android tools.",
    hero_desc: "Explore all public Arfoxcode repositories, from Android apps to open-source experiments.",
    hero_github: "View GitHub", hero_projects: "Explore Repositories",
    profile_desc: "Developer who builds utility apps, logging tools, automation experiments, and local readers.",
    projects_eyebrow: "Open source", projects_title: "All public repositories",
    projects_note: "This list is fetched directly from GitHub and refreshed automatically when the page loads.",
    repo_loading: "Loading public repositories...", repo_search_label: "Search repositories",
    repo_search_placeholder: "Search repository names or descriptions...",
    repo_count: "{count} public repositories found", repo_empty: "No repositories match your search.",
    repo_no_description: "No description has been added to this repository yet.",
    repo_open: "View repository on GitHub", repo_fork: "Fork", repo_archived: "Archived",
    repo_stars: "stars", repo_error: "Could not load repositories from GitHub. Refresh the page or visit the GitHub profile.",
    stack_eyebrow: "Stack", stack_title: "Technologies often used",
    about_eyebrow: "About", about_title: "Simple first, improved later.",
    about_desc: "This page is the Arfoxcode portfolio hub. Public repositories are fetched directly from the GitHub API so new projects appear without manually editing the list.",
    contact_title: "Contact & Links", contact_desc: "Find projects, code, and other updates here.",
    footer_prefix: "©", footer_text: "Built simply, because a portfolio does not need a suit and tie."
  }
};

let activeLanguage = "id";
let allRepositories = [];
let repositoriesLoaded = false;

function t(key) {
  return translations[activeLanguage][key] || translations.id[key] || key;
}

function applyLanguage(lang) {
  activeLanguage = translations[lang] ? lang : "id";
  document.documentElement.lang = activeLanguage;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[activeLanguage][key]) el.textContent = translations[activeLanguage][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[activeLanguage][key]) el.placeholder = translations[activeLanguage][key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === activeLanguage);
  });
  if (repositoriesLoaded) renderRepositories();
  try { localStorage.setItem("site-lang", activeLanguage); } catch (_) {}
}

function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

const repositoryIcons = {
  answerbubble: { emoji: "💬" },
  Areada: { image: "https://raw.githubusercontent.com/arfoxcode/Areada/main/assets/areada_icon_main_512.png", emoji: "🧭" },
  arfoxcode: { emoji: "⌘" },
  "arfoxcode.github.io": { emoji: "🌐" },
  assistive: { image: "https://raw.githubusercontent.com/arfoxcode/assistive/main/docs/icon.jpg", emoji: "🫧" },
  assistive_touch: { emoji: "👆" },
  "backup-gdrive": { emoji: "☁️" },
  "floating-ebook-reader": { emoji: "📚" },
  "notif-logs": { emoji: "🔔" },
  "novelringan-reader-flask": { emoji: "📖" },
  "rotation-lock": { emoji: "🔒" }
};

function createRepositoryIcon(repo) {
  const icon = makeElement("div", "repo-app-icon");
  const config = repositoryIcons[repo.name] || { emoji: "📦" };
  if (config.image) {
    const image = document.createElement("img");
    image.src = config.image;
    image.alt = "Ikon " + repo.name;
    image.loading = "lazy";
    image.onerror = () => icon.replaceChildren(makeElement("span", "", config.emoji));
    icon.appendChild(image);
  } else {
    icon.appendChild(makeElement("span", "", config.emoji));
  }
  return icon;
}
function renderRepositories() {
  const list = document.getElementById("repo-list");
  const search = document.getElementById("repo-search");
  const count = document.getElementById("repo-count");
  if (!list || !search || !count) return;

  const query = search.value.trim().toLowerCase();
  const filtered = allRepositories.filter((repo) => {
    const haystack = [repo.name, repo.description, repo.language, ...(repo.topics || [])]
      .filter(Boolean).join(" ").toLowerCase();
    return haystack.includes(query);
  });

  count.textContent = t("repo_count").replace("{count}", filtered.length);
  list.replaceChildren();

  if (!filtered.length) {
    list.appendChild(makeElement("article", "card project repo-placeholder", t("repo_empty")));
    return;
  }

  filtered.forEach((repo) => {
    const card = makeElement("article", "card repo-card");
    const icon = createRepositoryIcon(repo);
    const title = makeElement("h3", "", repo.name);
    const description = makeElement("p", "", repo.description || t("repo_no_description"));
    const meta = makeElement("div", "repo-meta");
    const language = repo.language || "Open source";
    meta.append(makeElement("span", "", language));
    meta.append(makeElement("span", "", "★ " + repo.stargazers_count + " " + t("repo_stars")));
    const updated = new Date(repo.updated_at);
    if (!Number.isNaN(updated.getTime())) {
      meta.append(makeElement("span", "", updated.toLocaleDateString(activeLanguage === "id" ? "id-ID" : "en-US")));
    }

    const tags = makeElement("div", "repo-tags");
    if (repo.fork) tags.append(makeElement("span", "tag", t("repo_fork")));
    if (repo.archived) tags.append(makeElement("span", "tag", t("repo_archived")));
    (repo.topics || []).slice(0, 3).forEach((topic) => tags.append(makeElement("span", "tag", topic)));

    const link = makeElement("a", "repo-link", t("repo_open"));
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", t("repo_open") + ": " + repo.name);

    card.append(icon, title, description, meta);
    if (tags.childElementCount) card.append(tags);
    card.append(link);
    list.appendChild(card);
  });
}

async function loadRepositories() {
  const list = document.getElementById("repo-list");
  const error = document.getElementById("repo-error");
  try {
    const response = await fetch("https://api.github.com/users/arfoxcode/repos?sort=updated&per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error("GitHub API returned " + response.status);
    const data = await response.json();
    allRepositories = data
      .filter((repo) => repo && repo.private === false)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    repositoriesLoaded = true;
    if (error) error.hidden = true;
    renderRepositories();
  } catch (err) {
    // Keep the built-in repository links visible when the public API is unavailable.
    if (error) {
      error.textContent = t("repo_error");
      error.hidden = false;
    }
    const count = document.getElementById("repo-count");
    if (count) count.textContent = "GitHub API";
    console.error("Unable to load public repositories:", err);
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});
document.getElementById("repo-search")?.addEventListener("input", renderRepositories);

let savedLang = "id";
try { savedLang = localStorage.getItem("site-lang") || "id"; } catch (_) {}
const browserLang = navigator.language && navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
applyLanguage(savedLang || browserLang);
loadRepositories();
