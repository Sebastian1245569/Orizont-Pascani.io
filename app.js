const DEFAULT_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1qbmQy5vzM8QKBAXR5CBt70HBJdZgxiXN?usp=sharing";

const DEFAULT_DATA = {
  campaigns: [
    {
      id: "camp-caravana",
      title: "Caravana '25 & Inițiative Civice",
      status: "Arhivă / Activități",
      type: "arhiva",
      capacity: 0,
      ageGroup: "Toate vârstele",
      description: "Acțiuni comunitare și proiecte prin care tinerii din Pașcani transformă ideile în implicare reală."
    },
    {
      id: "camp-festovleac-treasure",
      title: "Festovleac 6 & Treasure Hunt",
      status: "Evenimente comunitare",
      type: "active",
      capacity: 40,
      ageGroup: "7 - 18 ani",
      description: "Activități recreative, vânătoare de comori, lucru în echipă și spirit de comunitate alături de voluntari."
    },
    {
      id: "camp-8-martie",
      title: "Campanie de 8 Martie",
      status: "Inițiativă locală",
      type: "arhiva",
      capacity: 0,
      ageGroup: "Toate vârstele",
      description: "Moment dedicat comunității și implicării tinerilor prin activități tematice și zâmbete dăruite."
    }
  ],
  workshops: [
    {
      id: "atel-psihologie",
      title: "Atelierul de Psihologie — Episodul 1 (Partea 1)",
      schedule: "5 decembrie 2026, ora 14:00",
      location: "Pașcani",
      ageGroup: "10 - 18 ani",
      capacity: 25,
      bring: "Doar curiozitate și voie bună",
      description: "Întâlnire tematică de autocunoaștere, gestionarea emoțiilor și dialog deschis pentru tineri."
    },
    {
      id: "atel-tematice",
      title: "Ateliere Tematice & Educative",
      schedule: "Conform anunțurilor @orizontpascani",
      location: "Pașcani",
      ageGroup: "7 - 16 ani",
      capacity: 20,
      bring: "Sticlă cu apă și zâmbet",
      description: "Sesiuni practice, jocuri creative și ateliere interactive pentru copii și tineri."
    }
  ],
  events: [
    {
      id: "ev-1",
      date: "2026-12-05",
      time: "14:00 - 16:00",
      title: "Atelierul de Psihologie — Episodul 1",
      category: "atelier",
      location: "Pașcani, Centru",
      notes: "Curiozitate și voie bună"
    },
    {
      id: "ev-2",
      date: "2026-12-12",
      time: "11:00 - 13:30",
      title: "Întâlnire Voluntari & Planificare",
      category: "intalnire",
      location: "Pașcani",
      notes: "Agendă și idei noi"
    },
    {
      id: "ev-3",
      date: "2026-12-19",
      time: "12:00 - 15:00",
      title: "Campanie Comunitară de Iarnă",
      category: "campanie",
      location: "Pașcani",
      notes: "Îmbrăcăminte călduroasă"
    }
  ],
  photos: [
    {
      id: "ph-1",
      title: "Atelierul de Psihologie (5 dec. 2026)",
      category: "ateliere",
      src: "https://placehold.co/700x500/091a36/f5b700?text=Atelierul+de+Psihologie",
      driveUrl: ""
    },
    {
      id: "ph-2",
      title: "Tineri cu orizonturi largi — Comunitatea Pașcani",
      category: "comunitate",
      src: "https://placehold.co/700x850/155eef/ffffff?text=Tineri+cu+Orizonturi+Largi",
      driveUrl: ""
    },
    {
      id: "ph-3",
      title: "Festovleac 6 & Treasure Hunt / Caravana '25",
      category: "campanii",
      src: "https://placehold.co/700x520/eaf2fc/091a36?text=Campanii+Orizont+Pascani",
      driveUrl: ""
    }
  ],
  participants: [],
  ideas: [],
  projectResources: [],
  settings: {
    email: "contact@orizontpascani.ro",
    phone: "0740 000 000",
    instagram: "https://www.instagram.com/orizontpascani/",
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/",
    address: "Pașcani, județul Iași, România",
    bannerEnabled: false,
    bannerText: "Sâmbătă ne vedem la Atelierul de Psihologie! Mai sunt locuri libere!",
    countdownEnabled: true,
    ideasEnabled: true,
    faqEnabled: true,
    partnersEnabled: true
  }
};

window.state = JSON.parse(JSON.stringify(DEFAULT_DATA));
let state = window.state;
let isAdmin = false;
let useFirebase = false;
let db = null;
let auth = null;
let storage = null;

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedCalDate = null;
let currentLightboxList = [];
let currentLightboxIndex = 0;
let compressedImageBlob = null;

function initBackend() {
  const cfg = window.ORIZONT_FIREBASE_CONFIG;
  if (cfg && cfg.apiKey && cfg.apiKey !== "PUNE_AICI_API_KEY" && window.firebase) {
    try {
      firebase.initializeApp(cfg);
      db = firebase.firestore();
      auth = firebase.auth();
      storage = firebase.storage();
      useFirebase = true;

      auth.onAuthStateChanged((user) => {
        setAdminState(Boolean(user));
      });

      subscribeToCloudData();
      return;
    } catch (err) {
      console.warn("Firebase nu a putut fi inițializat, trecem pe mod local:", err);
    }
  }

  useFirebase = false;
  loadFromLocalStorage();
  if (sessionStorage.getItem("orizont_local_admin") === "1") {
    setAdminState(true);
  }
  renderAll();
}

function loadFromLocalStorage() {
  try {
    const saved = localStorage.getItem("orizont_pascani_state_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      state = {
        ...DEFAULT_DATA,
        ...parsed,
        settings: { ...DEFAULT_DATA.settings, ...(parsed.settings || {}) }
      };
      window.state = state;
    }
  } catch (e) {
    console.error(e);
  }
}

function saveLocalState() {
  if (!useFirebase) {
    localStorage.setItem("orizont_pascani_state_v2", JSON.stringify(state));
  }
}

function subscribeToCloudData() {
  const docRef = db.collection("orizont_site").doc("main_data");
  docRef.onSnapshot((snap) => {
    if (snap.exists) {
      const data = snap.data();
      state = {
        ...DEFAULT_DATA,
        ...data,
        settings: { ...DEFAULT_DATA.settings, ...(data.settings || {}) }
      };
      window.state = state;
    } else {
      docRef.set(state);
    }
    renderAll();
  });
}

window.persistState = async function persistState() {
  if (useFirebase && db) {
    await db.collection("orizont_site").doc("main_data").set(state);
  } else {
    saveLocalState();
    renderAll();
  }
};

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f5b700", "#155eef", "#2e90fa", "#ffffff", "#10b981"];
  const pieces = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 100,
    w: 8 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2.5 + Math.random() * 3.5,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * 360
  }));

  let frames = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 4;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames++;
    if (frames < 130) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

function renderAll() {
  applyModuleSettings();
  renderCampaigns();
  renderWorkshops();
  renderCalendar();
  populateActivitySelects();
  renderParticipants();
  renderGallery();
  renderContact();
  renderAdminIdeas();
  updateCompassCard();
  if (typeof window.renderProjectResources === "function") {
    window.renderProjectResources();
  }
}

function applyModuleSettings() {
  const s = state.settings;
  const banner = document.getElementById("top-announcement-bar");
  document.getElementById("top-announcement-text").textContent = s.bannerText || "";
  banner.classList.toggle("hidden", !s.bannerEnabled);

  document.getElementById("module-countdown").classList.toggle("hidden", !s.countdownEnabled);
  document.getElementById("module-ideas").classList.toggle("hidden", !s.ideasEnabled);
  document.getElementById("module-faq").classList.toggle("hidden", !s.faqEnabled);
  document.getElementById("module-partners").classList.toggle("hidden", !s.partnersEnabled);

  document.getElementById("toggle-banner").checked = Boolean(s.bannerEnabled);
  document.getElementById("banner-text-input").value = s.bannerText || "";
  document.getElementById("toggle-countdown").checked = Boolean(s.countdownEnabled);
  document.getElementById("toggle-ideas").checked = Boolean(s.ideasEnabled);
  document.getElementById("toggle-faq").checked = Boolean(s.faqEnabled);
  document.getElementById("toggle-partners").checked = Boolean(s.partnersEnabled);
}

function getTakenSpots(activityTitle) {
  return state.participants.filter(
    (p) => p.activity === activityTitle && p.status !== "lista_asteptare"
  ).length;
}

function renderCampaigns(filter = "toate") {
  const container = document.getElementById("campaigns-list");
  const list =
    filter === "toate"
      ? state.campaigns
      : state.campaigns.filter((c) => (c.type || "active") === filter);

  if (!list.length) {
    container.innerHTML = `<p class="muted">Nu există campanii în această categorie momentan.</p>`;
    return;
  }

  container.innerHTML = list
    .map((c) => {
      const fullLabel = `Campanie: ${c.title}`;
      const taken = getTakenSpots(fullLabel);
      const capText =
        c.capacity > 0 ? `🎟️ ${taken} / ${c.capacity} locuri ocupate` : `✨ Participare deschisă`;

      return `
        <article class="card">
          <div class="card-body">
            <div class="card-meta-row">
              <span class="tag">${escapeHtml(c.status)}</span>
              <span class="tag tag-blue">${escapeHtml(c.ageGroup || "Toate vârstele")}</span>
            </div>
            <h3>${escapeHtml(c.title)}</h3>
            <p class="muted">${escapeHtml(c.description)}</p>
            <ul class="card-details-list">
              <li>${capText}</li>
            </ul>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm" onclick="quickSelectActivity('${escapeHtml(fullLabel)}')">
                Mă înscriu
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="shareActivity('${escapeHtml(c.title)}')">
                📲 Trimite
              </button>
              <button type="button" class="btn btn-secondary btn-sm admin-only hidden" onclick="editCampaign('${c.id}')">
                ✏️
              </button>
              <button type="button" class="btn btn-danger btn-sm admin-only hidden" onclick="deleteCampaign('${c.id}')">
                🗑️
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWorkshops(searchTerm = "") {
  const container = document.getElementById("workshops-list");
  const q = searchTerm.toLowerCase().trim();
  const list = q
    ? state.workshops.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q)
      )
    : state.workshops;

  if (!list.length) {
    container.innerHTML = `<p class="muted">Nu am găsit ateliere care să corespundă căutării.</p>`;
    return;
  }

  container.innerHTML = list
    .map((w) => {
      const fullLabel = `Atelier: ${w.title}`;
      const taken = getTakenSpots(fullLabel);
      const cap = Number(w.capacity) || 20;
      const isFull = taken >= cap;

      return `
        <article class="card">
          <div class="card-body">
            <div class="card-meta-row">
              <span class="tag">📅 ${escapeHtml(w.schedule)}</span>
              <span class="tag tag-blue">${escapeHtml(w.ageGroup || "7 - 18 ani")}</span>
            </div>
            <h3>${escapeHtml(w.title)}</h3>
            <p class="muted">${escapeHtml(w.description)}</p>
            <ul class="card-details-list">
              <li>📍 <strong>Locație:</strong> ${escapeHtml(w.location || "Pașcani")}</li>
              <li>🎒 <strong>De adus:</strong> ${escapeHtml(w.bring || "Voie bună")}</li>
              <li>🎟️ <strong>Locuri:</strong> ${taken} / ${cap} ${isFull ? "(Listă așteptare)" : "disponibile"}</li>
            </ul>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm" onclick="quickSelectActivity('${escapeHtml(fullLabel)}')">
                ${isFull ? "Intră pe lista de rezervă" : "Rezervă loc"}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="shareActivity('${escapeHtml(w.title)}')">
                📲 WhatsApp
              </button>
              <button type="button" class="btn btn-secondary btn-sm admin-only hidden" onclick="editWorkshop('${w.id}')">
                ✏️
              </button>
              <button type="button" class="btn btn-danger btn-sm admin-only hidden" onclick="deleteWorkshop('${w.id}')">
                🗑️
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

window.quickSelectActivity = function (activityLabel) {
  const select = document.getElementById("participant-activity");
  select.value = activityLabel;
  document.getElementById("inscrieri").scrollIntoView({ behavior: "smooth" });
  showToast(`Ai selectat: ${activityLabel}`);
};

window.shareActivity = function (title) {
  const url = window.location.href.split("#")[0];
  const text = `Hai cu mine la „${title}” organizat de Orizont Pașcani! Te poți înscrie aici: ${url}`;
  if (navigator.share) {
    navigator.share({ title: "Orizont Pașcani", text, url }).catch(() => {});
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }
};

const MONTH_NAMES_RO = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
];

function renderCalendar() {
  const grid = document.getElementById("calendar-days-grid");
  const label = document.getElementById("cal-month-label");
  label.textContent = `${MONTH_NAMES_RO[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dayEvents = state.events.filter((ev) => ev.date === dateStr);
    const isSelected = selectedCalDate === dateStr;
    const dotsHtml = dayEvents
      .map((ev) => `<i class="dot dot-${escapeHtml(ev.category)}"></i>`)
      .join("");

    html += `
      <button type="button" class="cal-day ${isSelected ? "selected" : ""}" onclick="selectCalendarDay('${dateStr}')">
        <span>${day}</span>
        <div class="cal-dots">${dotsHtml}</div>
      </button>
    `;
  }
  grid.innerHTML = html;
}

window.selectCalendarDay = function (dateStr) {
  selectedCalDate = dateStr;
  renderCalendar();

  const heading = document.getElementById("selected-date-heading");
  const container = document.getElementById("selected-date-events");
  const [y, m, d] = dateStr.split("-");
  heading.textContent = `Întâlniri pe ${d}.${m}.${y}`;

  const dayEvents = state.events.filter((ev) => ev.date === dateStr);
  if (!dayEvents.length) {
    container.innerHTML = `<p class="muted">Nu sunt programate întâlniri în această zi.</p>`;
    return;
  }

  container.innerHTML = dayEvents
    .map(
      (ev) => `
      <div class="event-item-box">
        <div class="card-meta-row">
          <span class="tag">${escapeHtml(ev.category.toUpperCase())}</span>
          <strong>🕒 ${escapeHtml(ev.time)}</strong>
        </div>
        <h4 style="margin: 0.4rem 0 0.25rem;">${escapeHtml(ev.title)}</h4>
        <p class="muted" style="margin: 0 0 0.5rem;">
          📍 ${escapeHtml(ev.location)}<br/>
          ${ev.notes ? `🎒 De adus: ${escapeHtml(ev.notes)}` : ""}
        </p>
        <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
          <a href="#inscrieri" class="btn btn-primary btn-sm">Înscrie-te</a>
          <button type="button" class="btn btn-secondary btn-sm" onclick="downloadIcsFile('${ev.id}')">
            📅 Salvează în telefon
          </button>
          <button type="button" class="btn btn-danger btn-sm admin-only hidden" onclick="deleteCalendarEvent('${ev.id}')">
            🗑️
          </button>
        </div>
      </div>
    `
    )
    .join("");
};

window.downloadIcsFile = function (eventId) {
  const ev = state.events.find((e) => e.id === eventId);
  if (!ev) return;
  const cleanDate = ev.date.replace(/-/g, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `DTSTART:${cleanDate}T120000Z`,
    `DTEND:${cleanDate}T140000Z`,
    `SUMMARY:${ev.title} (Orizont Pașcani)`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:${ev.notes || "Întâlnire Orizont Pașcani"}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `Orizont_Pascani_${ev.date}.ics`;
  link.click();
  showToast("Evenimentul a fost descărcat pentru calendar!");
};

function populateActivitySelects() {
  const options = [
    ...state.workshops.map((w) => `Atelier: ${w.title}`),
    ...state.campaigns.map((c) => `Campanie: ${c.title}`)
  ];

  const regSelect = document.getElementById("participant-activity");
  const currentVal = regSelect.value;
  regSelect.innerHTML = options
    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
    .join("");
  if (options.includes(currentVal)) regSelect.value = currentVal;

  const filterSelect = document.getElementById("filter-participants-activity");
  const filterVal = filterSelect.value;
  filterSelect.innerHTML =
    `<option value="toate">Toate activitățile (${state.participants.length})</option>` +
    options
      .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
      .join("");
  if ([...options, "toate"].includes(filterVal)) filterSelect.value = filterVal;
}

function maskFullName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  const firstName = parts[0];
  const lastInitial = parts[parts.length - 1][0].toUpperCase();
  return `${firstName} ${lastInitial}.`;
}

function getActivityCapacity(activityLabel) {
  if (activityLabel.startsWith("Atelier: ")) {
    const title = activityLabel.replace("Atelier: ", "");
    const w = state.workshops.find((item) => item.title === title);
    return w ? Number(w.capacity) || 0 : 0;
  }
  if (activityLabel.startsWith("Campanie: ")) {
    const title = activityLabel.replace("Campanie: ", "");
    const c = state.campaigns.find((item) => item.title === title);
    return c ? Number(c.capacity) || 0 : 0;
  }
  return 0;
}

function renderParticipants() {
  const tbody = document.getElementById("participants-tbody");
  const filter = document.getElementById("filter-participants-activity").value;
  const list =
    filter === "toate"
      ? state.participants
      : state.participants.filter((p) => p.activity === filter);

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted">Nu există încă participanți înscriși pentru această selecție.</td></tr>`;
    return;
  }

  tbody.innerHTML = list
    .map((p) => {
      const displayName = isAdmin ? p.name : maskFullName(p.name);
      const statusBadge =
        p.status === "lista_asteptare"
          ? `<span class="tag">⏳ Listă așteptare</span>`
          : p.present
          ? `<span class="tag" style="background:#dcfce7;color:#166534;">✅ Prezent</span>`
          : `<span class="tag tag-blue">🎟️ Confirmat</span>`;

      return `
        <tr>
          <td><strong>${escapeHtml(displayName)}</strong></td>
          <td>${escapeHtml(p.age)} ani</td>
          <td>${escapeHtml(p.activity)}</td>
          <td>${statusBadge}</td>
          <td>${escapeHtml(p.date)}</td>
          <td class="admin-only hidden">
            <div style="font-size:0.78rem; margin-bottom:4px;">
              📞 ${escapeHtml(p.phone)} | ✉️ ${escapeHtml(p.email)} | Cod: <strong>${escapeHtml(p.code)}</strong>
            </div>
            <button type="button" class="btn btn-sm ${p.present ? "btn-secondary" : "btn-blue"}" onclick="togglePresence('${p.id}')">
              ${p.present ? "Anulează prezența" : "✅ Bifează Prezent"}
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="cancelRegistrationById('${p.id}')">
              Șterge
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.togglePresence = async function (id) {
  const idx = state.participants.findIndex((p) => p.id === id);
  if (idx === -1) return;
  state.participants[idx].present = !state.participants[idx].present;
  await persistState();
  showToast(
    state.participants[idx].present
      ? "Prezență confirmată! Diploma este acum activă pentru participant."
      : "Prezență anulată."
  );
};

window.cancelRegistrationById = async function (id) {
  const target = state.participants.find((p) => p.id === id);
  if (!target) return;

  state.participants = state.participants.filter((p) => p.id !== id);

  if (target.status !== "lista_asteptare") {
    const nextInLine = state.participants.find(
      (p) => p.activity === target.activity && p.status === "lista_asteptare"
    );
    if (nextInLine) {
      nextInLine.status = "confirmat";
    }
  }

  await persistState();
  showToast("Înscrierea a fost anulată, iar locul eliberat a fost actualizat.");
};

function openVolunteerBadgeModal(participant) {
  document.getElementById("badge-volunteer-name").textContent = participant.name;
  document.getElementById("badge-activity-name").textContent = participant.activity;
  document.getElementById("badge-unique-code").textContent = participant.code;
  document.getElementById("badge-status-pill").textContent =
    participant.status === "lista_asteptare" ? "LISTĂ AȘTEPTARE" : "VOLUNTAR CONFIRMAT";

  const diplomaBtn = document.getElementById("download-diploma-btn");
  diplomaBtn.classList.toggle("hidden", !participant.present);
  diplomaBtn.onclick = () => generateOfficialDiploma(participant);

  document.getElementById("badge-modal").classList.remove("hidden");
}

function generateOfficialDiploma(participant) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f4f8fe";
  ctx.fillRect(0, 0, 1200, 850);

  ctx.strokeStyle = "#091a36";
  ctx.lineWidth = 18;
  ctx.strokeRect(30, 30, 1140, 790);

  ctx.strokeStyle = "#f5b700";
  ctx.lineWidth = 6;
  ctx.strokeRect(52, 52, 1096, 746);

  ctx.fillStyle = "#091a36";
  ctx.font = "bold 46px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DIPLOMĂ DE PARTICIPARE & VOLUNTARIAT", 600, 175);

  ctx.fillStyle = "#155eef";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("Comunitatea Orizont Pașcani", 600, 230);

  ctx.fillStyle = "#475569";
  ctx.font = "24px sans-serif";
  ctx.fillText("Se acordă cu drag tânărului voluntar:", 600, 320);

  ctx.fillStyle = "#091a36";
  ctx.font = "bold 56px sans-serif";
  ctx.fillText(participant.name, 600, 405);

  ctx.fillStyle = "#334155";
  ctx.font = "26px sans-serif";
  ctx.fillText("pentru implicare, energie și participare activă la:", 600, 485);

  ctx.fillStyle = "#155eef";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText(participant.activity, 600, 545);

  ctx.fillStyle = "#64748b";
  ctx.font = "22px sans-serif";
  ctx.fillText(`Pașcani • Data: ${participant.date} • Cod verificare: ${participant.code}`, 600, 670);

  const link = document.createElement("a");
  link.download = `Diploma_Orizont_Pascani_${participant.name.replace(/\s+/g, "_")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Diploma oficială a fost descărcată!");
}

function renderGallery(filter = document.querySelector("#gallery-filters .active")?.dataset.filter || "toate") {
  const container = document.getElementById("photo-gallery");
  document.getElementById("drive-gallery").classList.toggle("hidden", filter !== "toate");
  currentLightboxList =
    filter === "toate"
      ? state.photos
      : state.photos.filter((p) => p.category === filter);

  if (!currentLightboxList.length) {
    container.innerHTML = `<p class="muted">Nu există fotografii în această categorie momentan.</p>`;
    return;
  }

  container.innerHTML = currentLightboxList
    .map((photo) => {
      const targetUrl =
        photo.driveUrl && photo.driveUrl.trim()
          ? photo.driveUrl.trim()
          : DEFAULT_DRIVE_FOLDER_URL;

      return `
        <article class="masonry-item">
          <a
            class="masonry-link"
            href="${escapeHtml(targetUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Deschide în Google Drive"
          >
            <img src="${escapeHtml(photo.src)}" alt="" loading="lazy" />
          </a>
          <div class="masonry-admin-bar">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editPhoto('${photo.id}')">
              ✏️ Schimbă
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deletePhoto('${photo.id}')">
              🗑️ Șterge
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

window.editPhoto = function (id) {
  const photo = state.photos.find((p) => p.id === id);
  if (!photo) return;
  compressedImageBlob = null;
  document.getElementById("photo-edit-id").value = photo.id;
  document.getElementById("photo-title").value = photo.title || "";
  document.getElementById("photo-category").value = photo.category || "ateliere";
  document.getElementById("photo-drive-url").value = photo.driveUrl || "";
  document.getElementById("photo-url").value = photo.src.startsWith("data:") ? "" : photo.src;
  document.getElementById("photo-preview-img").src = photo.src;
  document.getElementById("photo-preview-box").classList.remove("hidden");
  document.getElementById("cancel-photo-edit").classList.remove("hidden");
  document.getElementById("add-photo-form").scrollIntoView({ behavior: "smooth" });
};

window.openLightbox = function (index) {
  currentLightboxIndex = index;
  const photo = currentLightboxList[index];
  if (!photo) return;
  document.getElementById("lb-img").src = photo.src;
  document.getElementById("lb-title").textContent = photo.title;
  document.getElementById("lb-category").textContent = photo.category;
  document.getElementById("lightbox-modal").classList.remove("hidden");
};

function compressImageFile(file, maxWidth = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (blob) => {
            resolve({
              blob,
              dataUrl: canvas.toDataURL("image/jpeg", quality)
            });
          },
          "image/jpeg",
          quality
        );
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

window.deletePhoto = async function (id) {
  state.photos = state.photos.filter((p) => p.id !== id);
  await persistState();
  showToast("Fotografia a fost ștearsă din galerie.");
};

function renderContact() {
  const s = state.settings;
  document.getElementById("contact-address-text").textContent = s.address;
  document.getElementById("google-maps-link").href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;

  document.getElementById("contact-list-view").innerHTML = `
    <li>✉️ <strong>Email:</strong> <a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></li>
    <li>📞 <strong>Telefon:</strong> <a href="tel:${escapeHtml(s.phone)}">${escapeHtml(s.phone)}</a></li>
    <li>📸 <strong>Instagram:</strong> <a href="${escapeHtml(s.instagram)}" target="_blank" rel="noopener">@orizontpascani</a></li>
    <li>📘 <strong>Facebook:</strong> <a href="${escapeHtml(s.facebook)}" target="_blank" rel="noopener">Orizont Pașcani</a></li>
    <li>🎵 <strong>TikTok:</strong> <a href="${escapeHtml(s.tiktok)}" target="_blank" rel="noopener">@orizontpascani</a></li>
  `;

  document.getElementById("cfg-email").value = s.email || "";
  document.getElementById("cfg-phone").value = s.phone || "";
  document.getElementById("cfg-ig").value = s.instagram || "";
  document.getElementById("cfg-fb").value = s.facebook || "";
  document.getElementById("cfg-tt").value = s.tiktok || "";
  document.getElementById("cfg-address").value = s.address || "";
}

function updateCompassCard() {
  const firstWorkshop = state.workshops[0];
  if (!firstWorkshop) return;
  document.getElementById("compass-title").textContent = firstWorkshop.title;
  document.getElementById("compass-meta").textContent = `📅 ${firstWorkshop.schedule} • 📍 ${firstWorkshop.location}`;
  const taken = getTakenSpots(`Atelier: ${firstWorkshop.title}`);
  const free = Math.max(0, (Number(firstWorkshop.capacity) || 20) - taken);
  document.getElementById("compass-spots-badge").textContent =
    free > 0 ? `${free} locuri libere` : "Listă așteptare";

  document.getElementById("compass-join-btn").onclick = () =>
    quickSelectActivity(`Atelier: ${firstWorkshop.title}`);
  document.getElementById("compass-ics-btn").onclick = () => {
    if (state.events[0]) downloadIcsFile(state.events[0].id);
  };
}

function startCountdownTimer() {
  setInterval(() => {
    const nextEvent = state.events
      .map((e) => new Date(`${e.date}T12:00:00`))
      .filter((d) => d > new Date())
      .sort((a, b) => a - b)[0];

    if (!nextEvent) return;
    const diff = nextEvent - new Date();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  }, 1000);
}

function renderAdminIdeas() {
  const container = document.getElementById("admin-ideas-list");
  document.getElementById("ideas-count").textContent = state.ideas.length;
  if (!state.ideas.length) {
    container.innerHTML = `<p class="muted">Nu există idei trimise încă.</p>`;
    return;
  }
  container.innerHTML = state.ideas
    .map(
      (idea) => `
      <div style="background: var(--surface); padding: 0.6rem; border-radius: 10px; border: 1px solid var(--border); font-size: 0.84rem;">
        <strong>${escapeHtml(idea.author)}</strong> (${escapeHtml(idea.category)}):
        <p style="margin: 0.25rem 0;">${escapeHtml(idea.text)}</p>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteIdea('${idea.id}')">Șterge</button>
      </div>
    `
    )
    .join("");
}

window.deleteIdea = async function (id) {
  state.ideas = state.ideas.filter((i) => i.id !== id);
  await persistState();
};

window.editCampaign = function (id) {
  const c = state.campaigns.find((item) => item.id === id);
  if (!c) return;
  document.getElementById("campaign-edit-id").value = c.id;
  document.getElementById("campaign-title").value = c.title;
  document.getElementById("campaign-status").value = c.status;
  document.getElementById("campaign-type").value = c.type || "active";
  document.getElementById("campaign-capacity").value = c.capacity || 0;
  document.getElementById("campaign-age").value = c.ageGroup || "";
  document.getElementById("campaign-desc").value = c.description;
  document.getElementById("cancel-campaign-edit").classList.remove("hidden");
};

window.deleteCampaign = async function (id) {
  state.campaigns = state.campaigns.filter((c) => c.id !== id);
  await persistState();
  showToast("Campania a fost ștearsă.");
};

window.editWorkshop = function (id) {
  const w = state.workshops.find((item) => item.id === id);
  if (!w) return;
  document.getElementById("workshop-edit-id").value = w.id;
  document.getElementById("workshop-title").value = w.title;
  document.getElementById("workshop-schedule").value = w.schedule;
  document.getElementById("workshop-location").value = w.location || "Pașcani";
  document.getElementById("workshop-age").value = w.ageGroup || "";
  document.getElementById("workshop-capacity").value = w.capacity || 20;
  document.getElementById("workshop-bring").value = w.bring || "";
  document.getElementById("workshop-desc").value = w.description;
  document.getElementById("cancel-workshop-edit").classList.remove("hidden");
};

window.deleteWorkshop = async function (id) {
  state.workshops = state.workshops.filter((w) => w.id !== id);
  await persistState();
  showToast("Atelierul a fost șters.");
};

window.deleteCalendarEvent = async function (id) {
  state.events = state.events.filter((e) => e.id !== id);
  await persistState();
  selectCalendarDay(selectedCalDate);
  showToast("Evenimentul a fost șters din calendar.");
};

function setAdminState(active) {
  isAdmin = active;
  document.body.classList.toggle("admin-mode", active);
  renderAll();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const savedTheme = localStorage.getItem("orizont_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("theme-toggle-btn").textContent = savedTheme === "dark" ? "☀️" : "🌙";

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("orizont_theme", next);
    document.getElementById("theme-toggle-btn").textContent = next === "dark" ? "☀️" : "🌙";
  });

  const galleryModal = document.getElementById("gallery-modal");
  const driveGalleryFrame = document.getElementById("drive-gallery-frame");
  ["open-gallery-nav-btn", "open-gallery-hero-btn", "open-gallery-footer-btn", "open-gallery-mobile-btn"].forEach((btnId) => {
    document.getElementById(btnId)?.addEventListener("click", () => {
      galleryModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      driveGalleryFrame.src = driveGalleryFrame.dataset.src;
    });
  });

  document.getElementById("close-gallery-btn").addEventListener("click", () => {
    galleryModal.classList.add("hidden");
    document.body.style.overflow = "";
    driveGalleryFrame.removeAttribute("src");
  });

  document.querySelectorAll("#gallery-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#gallery-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  const lbModal = document.getElementById("lightbox-modal");
  document.getElementById("lb-close").addEventListener("click", () => lbModal.classList.add("hidden"));
  document.getElementById("lb-prev").addEventListener("click", () => {
    const prev = (currentLightboxIndex - 1 + currentLightboxList.length) % currentLightboxList.length;
    openLightbox(prev);
  });
  document.getElementById("lb-next").addEventListener("click", () => {
    const next = (currentLightboxIndex + 1) % currentLightboxList.length;
    openLightbox(next);
  });

  document.getElementById("photo-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const compressed = await compressImageFile(file);
    compressedImageBlob = compressed;
    document.getElementById("photo-preview-img").src = compressed.dataUrl;
    document.getElementById("photo-preview-box").classList.remove("hidden");
    showToast("Poză optimizată automat pentru web!");
  });

  document.getElementById("cancel-photo-edit").addEventListener("click", () => {
    document.getElementById("add-photo-form").reset();
    document.getElementById("photo-edit-id").value = "";
    document.getElementById("cancel-photo-edit").classList.add("hidden");
    document.getElementById("photo-preview-box").classList.add("hidden");
    compressedImageBlob = null;
  });

  document.getElementById("add-photo-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("photo-edit-id").value;
    const existing = editId ? state.photos.find((p) => p.id === editId) : null;
    const title = document.getElementById("photo-title").value.trim();
    const category = document.getElementById("photo-category").value;
    const driveUrl = document.getElementById("photo-drive-url").value.trim();
    const urlInput = document.getElementById("photo-url").value.trim();
    let finalSrc = urlInput || (existing ? existing.src : "");

    if (compressedImageBlob) {
      if (useFirebase && storage) {
        const ref = storage.ref(`galerie/${Date.now()}_orizont.jpg`);
        await ref.put(compressedImageBlob.blob);
        finalSrc = await ref.getDownloadURL();
      } else {
        finalSrc = compressedImageBlob.dataUrl;
      }
    }

    if (!finalSrc) {
      showToast("Te rog alege o poză sau introdu un link!");
      return;
    }

    const photoObj = {
      id: editId || "ph-" + Date.now(),
      title,
      category,
      src: finalSrc,
      driveUrl
    };

    if (editId && existing) {
      state.photos = state.photos.map((p) => (p.id === editId ? photoObj : p));
      showToast("Fotografia a fost actualizată!");
    } else {
      state.photos.unshift(photoObj);
      showToast("Fotografia a fost adăugată în Biblioteca Foto!");
    }

    await persistState();
    e.target.reset();
    document.getElementById("photo-edit-id").value = "";
    document.getElementById("cancel-photo-edit").classList.add("hidden");
    document.getElementById("photo-preview-box").classList.add("hidden");
    compressedImageBlob = null;
  });

  document.querySelectorAll("#campaign-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#campaign-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCampaigns(btn.dataset.campFilter);
    });
  });

  document.getElementById("activity-search").addEventListener("input", (e) => {
    renderWorkshops(e.target.value);
  });

  document.getElementById("cal-prev-btn").addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar();
  });

  document.getElementById("cal-next-btn").addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar();
  });

  document.getElementById("registration-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("participant-name").value.trim();
    const age = document.getElementById("participant-age").value.trim();
    const phone = document.getElementById("participant-phone").value.trim();
    const email = document.getElementById("participant-email").value.trim();
    const activity = document.getElementById("participant-activity").value;

    const cap = getActivityCapacity(activity);
    const taken = getTakenSpots(activity);
    const status = cap > 0 && taken >= cap ? "lista_asteptare" : "confirmat";
    const code = "ORZ-" + Math.floor(100 + Math.random() * 900);

    const newParticipant = {
      id: "part-" + Date.now(),
      name,
      age,
      phone,
      email,
      activity,
      status,
      present: false,
      code,
      date: new Date().toLocaleDateString("ro-RO")
    };

    state.participants.unshift(newParticipant);
    await persistState();
    e.target.reset();

    launchConfetti();
    openVolunteerBadgeModal(newParticipant);
    showToast(`Înscriere confirmată! Codul tău este ${code}`);
  });

  document.getElementById("lookup-btn").addEventListener("click", () => {
    const code = document.getElementById("lookup-code").value.trim().toUpperCase();
    const resBox = document.getElementById("lookup-result");
    const found = state.participants.find((p) => p.code.toUpperCase() === code);

    resBox.classList.remove("hidden");
    if (!found) {
      resBox.innerHTML = `<span style="color:#dc2626;">Nu am găsit nicio înscriere cu acest cod.</span>`;
      return;
    }

    resBox.innerHTML = `
      <strong>${escapeHtml(found.name)}</strong> — ${escapeHtml(found.activity)}<br/>
      Status: <strong>${found.present ? "✅ Prezent (Diplomă disponibilă)" : found.status}</strong>
      <div style="margin-top:0.5rem; display:flex; gap:0.4rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" id="view-found-badge">Vezi Ecuson / Diplomă</button>
        <button type="button" class="btn btn-danger btn-sm" id="self-cancel-btn">Anulează locul</button>
      </div>
    `;
    document.getElementById("view-found-badge").onclick = () => openVolunteerBadgeModal(found);
    document.getElementById("self-cancel-btn").onclick = async () => {
      await cancelRegistrationById(found.id);
      resBox.classList.add("hidden");
    };
  });

  ["close-badge-modal", "close-badge-btn-2"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      document.getElementById("badge-modal").classList.add("hidden");
    });
  });

  document.getElementById("filter-participants-activity").addEventListener("change", renderParticipants);

  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const headers = ["Nume", "Varsta", "Telefon", "Email", "Activitate", "Status", "Prezent", "Cod", "Data"];
    const rows = state.participants.map((p) => [
      p.name, p.age, p.phone, p.email, p.activity, p.status, p.present ? "DA" : "NU", p.code, p.date
    ]);
    const csv = "\uFEFF" + [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Participanti_Orizont_Pascani_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    showToast("Tabelul CSV a fost descărcat!");
  });

  document.getElementById("idea-box-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.ideas.unshift({
      id: "idea-" + Date.now(),
      author: document.getElementById("idea-author").value.trim(),
      category: document.getElementById("idea-category").value,
      text: document.getElementById("idea-text").value.trim()
    });
    await persistState();
    e.target.reset();
    showToast("Mulțumim! Ideea ta a ajuns în Cutia Orizont Pașcani!");
  });

  document.getElementById("copy-address-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(state.settings.address);
    showToast("Adresa a fost copiată!");
  });

  document.getElementById("add-campaign-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("campaign-edit-id").value;
    const payload = {
      id: editId || "camp-" + Date.now(),
      title: document.getElementById("campaign-title").value.trim(),
      status: document.getElementById("campaign-status").value.trim(),
      type: document.getElementById("campaign-type").value,
      capacity: Number(document.getElementById("campaign-capacity").value) || 0,
      ageGroup: document.getElementById("campaign-age").value.trim(),
      description: document.getElementById("campaign-desc").value.trim()
    };
    if (editId) {
      const idx = state.campaigns.findIndex((c) => c.id === editId);
      if (idx !== -1) state.campaigns[idx] = payload;
    } else {
      state.campaigns.unshift(payload);
    }
    await persistState();
    e.target.reset();
    document.getElementById("campaign-edit-id").value = "";
    document.getElementById("cancel-campaign-edit").classList.add("hidden");
    showToast("Campania a fost salvată!");
  });

  document.getElementById("cancel-campaign-edit").addEventListener("click", () => {
    document.getElementById("add-campaign-form").reset();
    document.getElementById("campaign-edit-id").value = "";
    document.getElementById("cancel-campaign-edit").classList.add("hidden");
  });

  document.getElementById("add-workshop-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("workshop-edit-id").value;
    const payload = {
      id: editId || "atel-" + Date.now(),
      title: document.getElementById("workshop-title").value.trim(),
      schedule: document.getElementById("workshop-schedule").value.trim(),
      location: document.getElementById("workshop-location").value.trim(),
      ageGroup: document.getElementById("workshop-age").value.trim(),
      capacity: Number(document.getElementById("workshop-capacity").value) || 20,
      bring: document.getElementById("workshop-bring").value.trim(),
      description: document.getElementById("workshop-desc").value.trim()
    };
    if (editId) {
      const idx = state.workshops.findIndex((w) => w.id === editId);
      if (idx !== -1) state.workshops[idx] = payload;
    } else {
      state.workshops.unshift(payload);
    }
    await persistState();
    e.target.reset();
    document.getElementById("workshop-edit-id").value = "";
    document.getElementById("cancel-workshop-edit").classList.add("hidden");
    showToast("Atelierul a fost salvat!");
  });

  document.getElementById("cancel-workshop-edit").addEventListener("click", () => {
    document.getElementById("add-workshop-form").reset();
    document.getElementById("workshop-edit-id").value = "";
    document.getElementById("cancel-workshop-edit").classList.add("hidden");
  });

  document.getElementById("add-event-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.events.push({
      id: "ev-" + Date.now(),
      date: document.getElementById("event-date").value,
      time: document.getElementById("event-time").value.trim(),
      title: document.getElementById("event-title").value.trim(),
      category: document.getElementById("event-category").value,
      location: document.getElementById("event-location").value.trim(),
      notes: document.getElementById("event-notes").value.trim()
    });
    await persistState();
    e.target.reset();
    showToast("Întâlnirea a fost adăugată în Orarul Lunar!");
  });

  document.getElementById("edit-contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.settings.email = document.getElementById("cfg-email").value.trim();
    state.settings.phone = document.getElementById("cfg-phone").value.trim();
    state.settings.instagram = document.getElementById("cfg-ig").value.trim();
    state.settings.facebook = document.getElementById("cfg-fb").value.trim();
    state.settings.tiktok = document.getElementById("cfg-tt").value.trim();
    state.settings.address = document.getElementById("cfg-address").value.trim();
    await persistState();
    showToast("Datele de contact au fost actualizate!");
  });

  document.getElementById("admin-login-trigger").addEventListener("click", () => {
    if (isAdmin) {
      document.getElementById("admin-hub-modal").classList.remove("hidden");
    } else {
      if (!useFirebase) {
        document.getElementById("auth-mode-hint").textContent =
          "Mod demonstrativ: pentru testare, configurează parola locală în firebase-config.js.";
      }
      document.getElementById("login-modal").classList.remove("hidden");
    }
  });

  document.getElementById("close-login-modal").addEventListener("click", () => {
    document.getElementById("login-modal").classList.add("hidden");
  });

  document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("admin-email").value.trim();
    const pass = document.getElementById("admin-password").value;
    const errEl = document.getElementById("login-error-msg");
    errEl.textContent = "";

    if (useFirebase && auth) {
      try {
        await auth.signInWithEmailAndPassword(email, pass);
        document.getElementById("login-modal").classList.add("hidden");
        showToast("Bun venit, Administrator Orizont Pașcani!");
      } catch (err) {
        errEl.textContent = "Email sau parolă incorectă.";
      }
    } else {
      if (window.ORIZONT_DEMO_ADMIN_PASSWORD && pass === window.ORIZONT_DEMO_ADMIN_PASSWORD) {
        sessionStorage.setItem("orizont_local_admin", "1");
        setAdminState(true);
        document.getElementById("login-modal").classList.add("hidden");
        showToast("Mod Administrator activat!");
      } else {
        errEl.textContent = "Parolă locală incorectă sau neconfigurată.";
      }
    }
  });

  document.getElementById("admin-logout-btn").addEventListener("click", async () => {
    if (useFirebase && auth) {
      await auth.signOut();
    } else {
      sessionStorage.removeItem("orizont_local_admin");
      setAdminState(false);
    }
    showToast("Te-ai deconectat din contul de administrator.");
  });

  document.getElementById("open-admin-panel-btn").addEventListener("click", () => {
    document.getElementById("admin-hub-modal").classList.remove("hidden");
  });

  document.getElementById("close-admin-hub").addEventListener("click", () => {
    document.getElementById("admin-hub-modal").classList.add("hidden");
  });

  document.getElementById("save-modules-btn").addEventListener("click", async () => {
    state.settings.bannerEnabled = document.getElementById("toggle-banner").checked;
    state.settings.bannerText = document.getElementById("banner-text-input").value.trim();
    state.settings.countdownEnabled = document.getElementById("toggle-countdown").checked;
    state.settings.ideasEnabled = document.getElementById("toggle-ideas").checked;
    state.settings.faqEnabled = document.getElementById("toggle-faq").checked;
    state.settings.partnersEnabled = document.getElementById("toggle-partners").checked;
    await persistState();
    showToast("Modulele opționale au fost actualizate!");
  });

  document.getElementById("backup-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Backup_Orizont_Pascani_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    showToast("Backup-ul complet .JSON a fost descărcat!");
  });

  document.getElementById("restore-json-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        state = { ...DEFAULT_DATA, ...imported };
        window.state = state;
        await persistState();
        showToast("Datele au fost restaurate cu succes!");
      } catch {
        showToast("Fișier backup invalid.");
      }
    };
    reader.readAsText(file);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  document.querySelectorAll(".stat-number").forEach((el) => {
    const target = Number(el.dataset.target) || 0;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 30);
  });

  startCountdownTimer();
  initBackend();
});
