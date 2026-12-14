(() => {
  "use strict";

  const STORAGE_KEY = "orizont_pascani_full_state_v5";
  const DRIVE_FOLDER_URL =
    window.ORIZONT_DRIVE_FOLDER_URL ||
    "https://drive.google.com/drive/folders/1qbmQy5vzM8QKBAXR5CBt70HBJdZgxiXN?usp=sharing";

  const SECTION_TOGGLES = [
    { key: "activities", label: "Secțiunea Campanii & Ateliere" },
    { key: "schedule", label: "Secțiunea Orar Lunar Întâlniri" },
    { key: "magazine", label: "Secțiunea Revista Digitală" },
    { key: "exhibition", label: "Secțiunea Expoziție Virtuală" },
    { key: "posters", label: "Secțiunea Arhivă Afișe" },
    { key: "volunteers", label: "Secțiunea Comunitatea Voluntarilor" },
    { key: "badgeChecker", label: "Card Verificator Ecuson & Pașaport" },
    { key: "leaderboard", label: "Card Clasamentul Voluntarilor Lunii" },
    { key: "badgesBox", label: "Card Sistem de Insigne (Badges)" },
    { key: "hofBox", label: "Card Peretele Onorii (Hall of Fame)" },
    { key: "quiz", label: "Secțiunea Quiz Voluntar" },
    { key: "enrollBox", label: "Tabel / Formular Înscrieri" },
    { key: "absenceBox", label: "Tabel / Formular Anunță Absență" },
    { key: "ideaBox", label: "Tabel / Formular Propune Idee" },
    { key: "newsletterBox", label: "Tabel / Formular Newsletter Lunar" },
    { key: "links", label: "Secțiunea Linkuri Rapide" },
    { key: "contact", label: "Secțiunea Locație & Contact" }
  ];

  const DEFAULT_STATE = {
    lang: "ro",
    theme: localStorage.getItem("orizont_theme") || "light",
    fontScale: localStorage.getItem("orizont_font_scale") || "normal",
    adminLoggedIn: false,
    whatsappUrl: "https://whatsapp.com/channel/",
    instagramUrl: "https://www.instagram.com/orizontpascani/",
    customLinks: [],
    customBadges: ["Artist", "Ecologist", "Spirit de Echipă", "Organizator"],
    visibleTables: {
      activities: true,
      schedule: true,
      magazine: true,
      exhibition: true,
      posters: true,
      volunteers: true,
      badgeChecker: true,
      leaderboard: true,
      badgesBox: true,
      hofBox: true,
      quiz: true,
      enrollBox: true,
      absenceBox: true,
      ideaBox: true,
      newsletterBox: true,
      links: true,
      contact: true
    },
    siteTexts: {
      bannerText: "Înscrierile la noile ateliere de weekend sunt deschise!",
      brandName: "Orizont Pașcani",
      brandNameFooter: "Orizont Pașcani",
      brandTagline: "Comunitate & Voluntariat",
      heroBadge: "☀️ Pașcani • Voluntariat & Inițiative Tineri",
      heroTitle: "Construim orizonturi noi prin ateliere, joacă și implicare",
      heroLead:
        "Platforma comunității Orizont Pașcani pentru copii, adolescenți, părinți și coordonatori: campanii locale, ateliere creative, orar lunar, fotografii și recunoașterea voluntarilor.",
      stat1Value: "140+",
      stat1Label: "Copii & Voluntari",
      stat2Value: "24+",
      stat2Label: "Ateliere & Campanii",
      stat3Value: "100%",
      stat3Label: "Energie & Zâmbete",
      secActivitiesTitle: "Campanii & Ateliere",
      secActivitiesSub: "Activitățile adăugate de coordonatori apar aici automat.",
      secScheduleTitle: "Orar Lunar al Întâlnirilor",
      secScheduleSub: "Apasă pe o zi marcată pentru a vedea întâlnirile programate din Admin.",
      secMagazineTitle: "Revista Digitală Orizont",
      secMagazineSub: "Articole scrise de tineri și ediții PDF răsfoibile adăugate din Admin.",
      secExpoTitle: "Expoziție Virtuală — Lucrările Copiilor",
      secExpoSub: "Desene, colaje și lucrări încărcate de coordonatori la ateliere.",
      secPostersTitle: "Arhivă Afișe & Postere",
      secPostersSub: "Posterele și afișele edițiilor anterioare adăugate din Admin.",
      secVolunteersTitle: "Comunitatea Voluntarilor Orizont",
      secVolunteersSub:
        "Verifică ecusonul digital, pașaportul, clasamentul lunii, insignele și Hall of Fame.",
      secContactTitle: "📍 Locație Pașcani & Contact",
      secContactSub:
        "Ne întâlnim în Pașcani pentru ateliere, planificare și campanii comunitare.",
      contactCity: "Pașcani, Județul Iași",
      contactEmail: "contact@orizontpascani.ro",
      contactIg: "https://www.instagram.com/orizontpascani/"
    },
    activities: [],
    photos: [],
    drivePhotos: [
      {
        id: "drv-1",
        title: "1.jpeg (Google Drive)",
        viewUrl:
          "https://drive.google.com/file/d/1aZ2MZlqheLiapZRzRepSYeiZ52FmCrUc/view?usp=drivesdk",
        thumbUrl:
          "https://drive.google.com/thumbnail?id=1aZ2MZlqheLiapZRzRepSYeiZ52FmCrUc&sz=w1000"
      }
    ],
    magazinePages: [],
    exhibition: [],
    posters: [],
    volunteers: [],
    enrollments: [],
    ideas: [],
    newsletterSubscribers: [],
    bugReports: []
  };

  const DAILY_QUOTES = {
    ro: [
      {
        text: "Binele făcut din inimă este singura lumină care crește atunci când o împarți.",
        author: "Orizont Pașcani"
      },
      {
        text: "Un pas mic făcut împreună cu alții poate schimba o zi întreagă pentru cineva.",
        author: "Comunitatea Voluntarilor"
      },
      {
        text: "Curiozitatea copiilor și energia tinerilor sunt motorul celor mai frumoase idei.",
        author: "Mentor Orizont"
      }
    ],
    en: [
      {
        text: "Kindness done from the heart is the only light that grows when you share it.",
        author: "Orizont Pașcani"
      },
      {
        text: "A small step taken together can brighten someone's entire day.",
        author: "Volunteer Community"
      },
      {
        text: "Children's curiosity and youth energy drive the best community ideas.",
        author: "Orizont Mentor"
      }
    ]
  };

  const I18N = {
    ro: {
      bannerCta: "Înscrie-te acum →",
      brandSub: "Comunitate & Voluntariat",
      navHome: "Acasă",
      navActivities: "Activități",
      navSchedule: "Orar",
      navMagazine: "Revista",
      navExpo: "Expoziție",
      navVolunteers: "Voluntari",
      navGalleryBtn: "🖼️ Biblioteca Foto",
      adminBtn: "⚙️ Admin",
      searchPlaceholder: "Caută campanii, ateliere, poze, revistă sau voluntari...",
      clearBtn: "Șterge",
      drawerTitle: "Navigare Rapidă Orizont",
      drawerHome: "🏠 Pagina Principală",
      drawerGallery: "🖼️ Biblioteca Foto & Google Drive",
      drawerActivities: "🎯 Campanii & Ateliere",
      drawerSchedule: "📅 Orar Lunar Întâlniri",
      drawerMagazine: "📖 Revista Digitală Orizont",
      drawerExpo: "🎨 Expoziție Virtuală Copii",
      drawerPosters: "📌 Arhivă Afișe & Postere",
      drawerVolunteers: "🏅 Ecuson, Pașaport & Hall of Fame",
      drawerQuiz: "✨ Quiz: Ce tip de voluntar ești?",
      drawerEnroll: "✍️ Înscrieri & Absențe",
      drawerIdeas: "💡 Propune o Idee de Atelier",
      drawerLinks: "🔗 Pagină Linkuri & WhatsApp",
      drawerContact: "📍 Locație Pașcani & Contact",
      drawerMemory: "🧩 Mini-Joc Memory Tabere",
      drawerEcoGame: "🌱 Mini-Joc Sortare Eco & Voluntariat",
      drawerMissionGame: "🧭 Mini-Joc Misiuni Comunitare",
      drawerPrivacy: "🔒 Politica de Confidențialitate",
      drawerBug: "🐞 Raportează o Problemă",
      heroTitle: "Construim orizonturi noi prin ateliere, joacă și implicare",
      heroLead:
        "Platforma comunității Orizont Pașcani pentru copii, adolescenți, părinți și coordonatori: campanii locale, ateliere creative, orar lunar, fotografii și recunoașterea voluntarilor.",
      ctaEnroll: "Înscrie-te la un atelier",
      ctaGallery: "🖼️ Deschide Biblioteca Foto",
      ctaQr: "📱 Distribuie & Cod QR",
      ctaPush: "🔔 Notificări",
      stat1Default: "Copii & Voluntari",
      stat2Default: "Ateliere & Campanii",
      stat3Default: "Energie & Zâmbete",
      quoteBadge: "✨ Citatul Zilei",
      nextQuoteBtn: "Alt citat",
      copyBtn: "Copiază",
      secActivitiesTitle: "Campanii & Ateliere",
      secActivitiesSub: "Activitățile adăugate de coordonatori apar aici automat.",
      filterAll: "Toate",
      filterCampaigns: "Campanii",
      filterWorkshops: "Ateliere",
      secScheduleTitle: "Orar Lunar al Întâlnirilor",
      secScheduleSub: "Apasă pe o zi marcată pentru a vedea întâlnirile programate din Admin.",
      prevMonth: "← Luna anterioară",
      nextMonth: "Luna următoare →",
      dayDetailsTitle: "Detalii Zi",
      dayDetailsHint: "Selectează o zi din calendar pentru a vedea programul.",
      secMagazineTitle: "Revista Digitală Orizont",
      secMagazineSub: "Articole scrise de tineri și ediții PDF răsfoibile adăugate din Admin.",
      openFlipbookBtn: "📖 Deschide Cititor PDF Răsfoibil",
      secExpoTitle: "Expoziție Virtuală — Lucrările Copiilor",
      secExpoSub: "Desene, colaje și lucrări încărcate de coordonatori la ateliere.",
      secPostersTitle: "Arhivă Afișe & Postere",
      secPostersSub: "Posterele și afișele edițiilor anterioare adăugate din Admin.",
      secVolunteersTitle: "Comunitatea Voluntarilor Orizont",
      secVolunteersSub:
        "Verifică ecusonul digital, pașaportul, clasamentul lunii, insignele și Hall of Fame.",
      badgeCheckerTitle: "🪪 Verificator Ecuson & Pașaport Voluntar",
      badgeCheckerHint: "Introdu codul ecusonului sau numele voluntarului adăugat în Admin.",
      badgePlaceholder: "Cod ecuson (ex. ORZ-104) sau nume...",
      verifyBtn: "Verifică",
      leaderboardTitle: "🏆 Clasamentul Voluntarilor Lunii",
      badgesTitle: "🎖️ Sistem de Insigne (Badges)",
      hofTitle: "🌟 Peretele Onorii (Hall of Fame: 10 / 20 / 50+ activități)",
      quizTitle: "✨ Quiz: Ce tip de voluntar ești?",
      quizSub: "Răspunde la întrebările de mai jos și descoperă rolul tău în Orizont Pașcani.",
      enrollTitle: "✍️ Înscriere la Atelier / Campanie",
      lblFullName: "Nume și prenume participant",
      lblAge: "Vârstă",
      lblContact: "Email sau telefon părinte/voluntar",
      lblChooseActivity: "Alege atelierul sau campania",
      submitEnrollBtn: "Trimite înscrierea & Generează Ecuson",
      absenceTitle: "🙋 Anunță o Absență",
      absenceSub: "Ești deja înscris, dar nu mai poți ajunge? Anunță rapid coordonatorii.",
      lblIdent: "Nume participant sau cod ecuson",
      lblActivity: "Activitatea",
      lblReason: "Motiv scurt (opțional)",
      submitAbsenceBtn: "Anunță absența",
      ideaTitle: "💡 Propune o Idee de Atelier",
      ideaSub: "Copiii și părinții pot sugera jocuri, teme sau proiecte comunitare.",
      lblAuthor: "Numele tău (sau „Anonim”)",
      lblIdeaText: "Descrierea ideii",
      submitIdeaBtn: "Trimite ideea",
      newsletterTitle: "📬 Newsletter Lunar Orizont",
      newsletterSub: "Primești lunar rezumatul activităților, poze și noutăți.",
      lblEmail: "Adresă de email",
      submitNewsletterBtn: "Abonează-te",
      linktreeTitle: "🔗 Orizont Pașcani — Linkuri Rapide (orizont-pascani/linkuri)",
      linktreeSub: "Apasă direct pe orice link pentru a-l deschide.",
      waLink: "💬 Grup / Canal WhatsApp Voluntari ↗",
      ltGallery: "🖼️ Biblioteca Foto & Google Drive",
      ltEnroll: "✍️ Formular Înscriere Ateliere",
      ltMagazine: "📖 Revista Digitală Orizont",
      ltQuiz: "✨ Quiz: Ce tip de voluntar ești?",
      ltQr: "📱 Generează Cod QR pentru Afiș",
      secContactTitle: "📍 Locație Pașcani & Contact",
      secContactSub:
        "Ne întâlnim în Pașcani pentru ateliere, planificare și campanii comunitare.",
      lblCity: "Oraș:",
      openMapsBtn: "Deschide în Google Maps ↗",
      privacyBtn: "🔒 Confidențialitate",
      bugBtn: "🐞 Raportează o problemă",
      backHomeBtn: "← Înapoi la Pagina Principală",
      photoLibPageTitle: "🖼️ Biblioteca Foto Orizont Pașcani",
      photoLibPageSub:
        "Colaj foto tip Pinterest (fără spații între poze) + Tablou conectat direct la folderul Google Drive.",
      downloadZipBtn: "📦 Descarcă album (ZIP)",
      slideshowBtn: "🖥️ Slideshow Ecran Complet",
      addPhotosAdminBtn: "+ Adaugă Poze (Admin)",
      boardCommunityTitle: "📸 Tablou 1: Colaj Foto Stil Pinterest (Linkuri & Imagini JPEG/PNG)",
      boardCommunitySub:
        "Pozele sunt alipite în colaj continuu fără goluri, cu reacții rapide și descărcare ZIP.",
      boardDriveTitle: "☁️ Tablou 2: Tablou Conectat Google Drive",
      boardDriveSub: "Sincronizat cu folderul partajat Google Drive Orizont Pașcani.",
      openDriveFolderBtn: "Deschide Folderul Google Drive ↗",
      footerRights: "Toate drepturile rezervate.",
      footerPrivacy: "Confidențialitate pe înțelesul tuturor",
      footerBug: "Raportează o problemă",
      footerMemory: "Mini-Joc Memory",
      footerEcoGame: "Joc Eco & Voluntariat",
      footerMissionGame: "Misiuni Comunitare",
      flipbookModalTitle: "📖 Revista Digitală Orizont — Ediție Răsfoibilă & PDF",
      prevPageBtn: "← Pagina anterioară",
      nextPageBtn: "Pagina următoare →",
      qrModalTitle: "📱 Distribuie Orizont Pașcani (Cod QR)",
      qrModalSub: "Scanează codul QR de pe afișe fizice sau copiază linkul:",
      privacyModalTitle: "🔒 Politica de Confidențialitate pe Înțelesul Tuturor",
      privItem1: "Ce date cerem: doar numele, vârsta și datele de contact pentru organizarea atelierelor.",
      privItem2: "Cine vede datele: doar coordonatorii autorizați în panoul de administrare.",
      privItem3: "Drepturile tale: poți cere oricând modificarea sau ștergerea datelor.",
      bugModalTitle: "🐞 Raportează o Problemă pe Site",
      bugFieldLabel: "Descrie problema sau sugestia tehnică:",
      sendBtn: "Trimite",
      memoryModalTitle: "🧩 Mini-Joc Educativ: Memory din Tabere",
      ecoGameTitle: "🌱 Mini-Joc: Sortare Eco & Voluntariat",
      ecoGameDesc: "Alege categoria potrivită pentru fiecare resursă din taberele Orizont și strânge puncte de voluntar!",
      missionGameTitle: "🧭 Mini-Joc: Misiuni Comunitare în Pașcani",
      missionGameDesc: "Rezolvă misiunile de echipă pentru copii și tineri și deblochează titlul de Coordonator Junior!",
      movesLbl: "Mutări",
      matchesLbl: "Perechi",
      scoreLbl: "Scor",
      roundLbl: "Rundă",
      xpLbl: "XP Comunitate",
      restartBtn: "Joacă din nou",
      emptyActivities:
        "Nu există încă activități publicate. Intră în Panoul Admin pentru a adăuga primele ateliere sau campanii.",
      emptyMagazine:
        "Revista este goală momentan. Adaugă articole sau fișiere PDF din Panoul Admin.",
      emptyExpo:
        "Expoziția este goală momentan. Încarcă lucrările copiilor din Panoul Admin.",
      emptyPosters:
        "Arhiva de afișe este goală momentan. Adaugă postere din Panoul Admin.",
      emptyPhotos:
        "Nu există încă poze în acest colaj. Apasă pe „+ Adaugă Poze (Admin)” pentru a încărca imagini JPEG/PNG sau linkuri.",
      emptyVolunteers: "Niciun voluntar adăugat încă în Admin."
    },
    en: {
      bannerCta: "Sign up now →",
      brandSub: "Community & Youth Volunteering",
      navHome: "Home",
      navActivities: "Activities",
      navSchedule: "Schedule",
      navMagazine: "Magazine",
      navExpo: "Exhibition",
      navVolunteers: "Volunteers",
      navGalleryBtn: "🖼️ Photo Library",
      adminBtn: "⚙️ Admin",
      searchPlaceholder: "Search campaigns, workshops, photos, magazine, or volunteers...",
      clearBtn: "Clear",
      drawerTitle: "Orizont Quick Navigation",
      drawerHome: "🏠 Main Page",
      drawerGallery: "🖼️ Photo Library & Google Drive",
      drawerActivities: "🎯 Campaigns & Workshops",
      drawerSchedule: "📅 Monthly Meeting Schedule",
      drawerMagazine: "📖 Orizont Digital Magazine",
      drawerExpo: "🎨 Kids Virtual Exhibition",
      drawerPosters: "📌 Posters & Flyers Archive",
      drawerVolunteers: "🏅 Badge, Passport & Hall of Fame",
      drawerQuiz: "✨ Quiz: What kind of volunteer are you?",
      drawerEnroll: "✍️ Registrations & Absences",
      drawerIdeas: "💡 Suggest a Workshop Idea",
      drawerLinks: "🔗 Quick Links & WhatsApp",
      drawerContact: "📍 Pașcani Location & Contact",
      drawerMemory: "🧩 Camp Memory Mini-Game",
      drawerEcoGame: "🌱 Eco Sorting & Volunteering Game",
      drawerMissionGame: "🧭 Community Missions Mini-Game",
      drawerPrivacy: "🔒 Privacy Policy",
      drawerBug: "🐞 Report an Issue",
      heroTitle: "Building new horizons through workshops, play & community action",
      heroLead:
        "Orizont Pașcani platform for youth, parents, and coordinators: local campaigns, creative workshops, monthly schedule, photo library, and volunteer recognition.",
      ctaEnroll: "Join a workshop",
      ctaGallery: "🖼️ Open Photo Library",
      ctaQr: "📱 Share & QR Code",
      ctaPush: "🔔 Notifications",
      stat1Default: "Kids & Volunteers",
      stat2Default: "Workshops & Campaigns",
      stat3Default: "Energy & Smiles",
      quoteBadge: "✨ Quote of the Day",
      nextQuoteBtn: "Another quote",
      copyBtn: "Copy",
      secActivitiesTitle: "Campaigns & Workshops",
      secActivitiesSub: "Activities added by coordinators appear here automatically.",
      filterAll: "All",
      filterCampaigns: "Campaigns",
      filterWorkshops: "Workshops",
      secScheduleTitle: "Monthly Meeting Schedule",
      secScheduleSub: "Click a highlighted date to inspect scheduled sessions.",
      prevMonth: "← Previous month",
      nextMonth: "Next month →",
      dayDetailsTitle: "Day Details",
      dayDetailsHint: "Select a date on the calendar to view scheduled events.",
      secMagazineTitle: "Orizont Digital Magazine",
      secMagazineSub: "Youth-written articles and flipbook PDF editions added via Admin.",
      openFlipbookBtn: "📖 Open Flipbook PDF Reader",
      secExpoTitle: "Virtual Exhibition — Kids' Artwork",
      secExpoSub: "Drawings, collages, and workshop creations uploaded by coordinators.",
      secPostersTitle: "Posters & Flyers Archive",
      secPostersSub: "Campaign posters and flyers added via Admin.",
      secVolunteersTitle: "Orizont Volunteer Community",
      secVolunteersSub:
        "Verify digital badges, activity passports, monthly leaderboard, badges, and Hall of Fame.",
      badgeCheckerTitle: "🪪 Digital Badge & Volunteer Passport Checker",
      badgeCheckerHint: "Enter a badge code or volunteer name added in Admin.",
      badgePlaceholder: "Badge code (e.g. ORZ-104) or name...",
      verifyBtn: "Verify",
      leaderboardTitle: "🏆 Volunteers of the Month Leaderboard",
      badgesTitle: "🎖️ Skill Badges System",
      hofTitle: "🌟 Hall of Fame (10 / 20 / 50+ activities)",
      quizTitle: "✨ Quiz: What kind of volunteer are you?",
      quizSub: "Answer the quick questions below to discover your Orizont Pașcani role.",
      enrollTitle: "✍️ Workshop / Campaign Registration",
      lblFullName: "Participant full name",
      lblAge: "Age",
      lblContact: "Parent/volunteer email or phone",
      lblChooseActivity: "Choose workshop or campaign",
      submitEnrollBtn: "Submit Registration & Generate Badge",
      absenceTitle: "🙋 Report an Absence",
      absenceSub: "Already registered but can't attend? Let coordinators know quickly.",
      lblIdent: "Participant name or badge code",
      lblActivity: "Activity",
      lblReason: "Short reason (optional)",
      submitAbsenceBtn: "Submit absence",
      ideaTitle: "💡 Suggest a Workshop Idea",
      ideaSub: "Kids and parents can propose games, topics, or community projects.",
      lblAuthor: "Your name (or 'Anonymous')",
      lblIdeaText: "Idea description",
      submitIdeaBtn: "Submit idea",
      newsletterTitle: "📬 Orizont Monthly Newsletter",
      newsletterSub: "Receive monthly activity recaps, photos, and news.",
      lblEmail: "Email address",
      submitNewsletterBtn: "Subscribe",
      linktreeTitle: "🔗 Orizont Pașcani — Quick Links (orizont-pascani/linkuri)",
      linktreeSub: "Click any link directly to open it.",
      waLink: "💬 Volunteer WhatsApp Group / Channel ↗",
      ltGallery: "🖼️ Photo Library & Google Drive",
      ltEnroll: "✍️ Workshop Registration Form",
      ltMagazine: "📖 Orizont Digital Magazine",
      ltQuiz: "✨ Quiz: What kind of volunteer are you?",
      ltQr: "📱 Generate Poster QR Code",
      secContactTitle: "📍 Pașcani Location & Contact",
      secContactSub:
        "We meet in Pașcani for workshops, planning, and community campaigns.",
      lblCity: "City:",
      openMapsBtn: "Open in Google Maps ↗",
      privacyBtn: "🔒 Privacy Policy",
      bugBtn: "🐞 Report an issue",
      backHomeBtn: "← Back to Main Page",
      photoLibPageTitle: "🖼️ Orizont Pașcani Photo Library",
      photoLibPageSub:
        "Pinterest-style seamless photo collage + Live Google Drive connected board.",
      downloadZipBtn: "📦 Download Album (ZIP)",
      slideshowBtn: "🖥️ Fullscreen Slideshow",
      addPhotosAdminBtn: "+ Add Photos (Admin)",
      boardCommunityTitle: "📸 Board 1: Pinterest Collage (Links & JPEG/PNG Uploads)",
      boardCommunitySub:
        "Photos are stitched in a seamless collage with zero gaps, quick reactions, and ZIP download.",
      boardDriveTitle: "☁️ Board 2: Connected Google Drive Board",
      boardDriveSub: "Synced with the shared Orizont Pașcani Google Drive folder.",
      openDriveFolderBtn: "Open Google Drive Folder ↗",
      footerRights: "All rights reserved.",
      footerPrivacy: "Plain-Language Privacy Policy",
      footerBug: "Report an issue",
      footerMemory: "Memory Mini-Game",
      footerEcoGame: "Eco & Volunteering Game",
      footerMissionGame: "Community Missions",
      flipbookModalTitle: "📖 Orizont Digital Magazine — Flipbook & PDF Reader",
      prevPageBtn: "← Previous page",
      nextPageBtn: "Next page →",
      qrModalTitle: "📱 Share Orizont Pașcani (QR Code)",
      qrModalSub: "Scan the QR code on physical posters or copy the link:",
      privacyModalTitle: "🔒 Plain-Language Privacy Policy",
      privItem1: "What data we collect: only name, age, and contact details to run workshops.",
      privItem2: "Who sees the data: only authorized coordinators in the admin panel.",
      privItem3: "Your rights: you can request edits or deletion at any time.",
      bugModalTitle: "🐞 Report a Website Issue",
      bugFieldLabel: "Describe the issue or technical suggestion:",
      sendBtn: "Send",
      memoryModalTitle: "🧩 Educational Mini-Game: Camp Memory",
      ecoGameTitle: "🌱 Mini-Game: Eco Sorting & Volunteering",
      ecoGameDesc: "Pick the right category for each camp item and collect volunteer points!",
      missionGameTitle: "🧭 Mini-Game: Community Missions in Pașcani",
      missionGameDesc: "Complete youth team missions and unlock the Junior Coordinator title!",
      movesLbl: "Moves",
      matchesLbl: "Matches",
      scoreLbl: "Score",
      roundLbl: "Round",
      xpLbl: "Community XP",
      restartBtn: "Play again",
      emptyActivities:
        "No activities published yet. Open Admin Panel to add workshops or campaigns.",
      emptyMagazine:
        "The magazine is currently blank. Add articles or PDF files from Admin Panel.",
      emptyExpo:
        "The virtual exhibition is currently blank. Upload kids' artwork from Admin Panel.",
      emptyPosters:
        "The posters archive is currently blank. Add posters from Admin Panel.",
      emptyPhotos:
        "No photos in this collage yet. Click '+ Add Photos (Admin)' to upload JPEG/PNG images or links.",
      emptyVolunteers: "No volunteers added in Admin yet."
    }
  };

  const EDITABLE_FIELD_LABELS = {
    bannerText: "Banner anunț sus",
    brandName: "Nume organizație (Header)",
    brandNameFooter: "Nume organizație (Footer)",
    brandTagline: "Subtitlu logo",
    heroBadge: "Badge Hero",
    heroTitle: "Titlu principal Hero",
    heroLead: "Descriere Hero",
    stat1Value: "Statistică 1 — Număr (ex: 140+)",
    stat1Label: "Statistică 1 — Text (ex: Copii & Voluntari)",
    stat2Value: "Statistică 2 — Număr (ex: 24+)",
    stat2Label: "Statistică 2 — Text (ex: Ateliere & Campanii)",
    stat3Value: "Statistică 3 — Număr (ex: 100%)",
    stat3Label: "Statistică 3 — Text (ex: Energie & Zâmbete)",
    secActivitiesTitle: "Titlu secțiune Activități",
    secActivitiesSub: "Subtitlu secțiune Activități",
    secScheduleTitle: "Titlu secțiune Orar",
    secScheduleSub: "Subtitlu secțiune Orar",
    secMagazineTitle: "Titlu secțiune Revistă",
    secMagazineSub: "Subtitlu secțiune Revistă",
    secExpoTitle: "Titlu secțiune Expoziție",
    secExpoSub: "Subtitlu secțiune Expoziție",
    secPostersTitle: "Titlu secțiune Arhivă Afișe",
    secPostersSub: "Subtitlu secțiune Arhivă Afișe",
    secVolunteersTitle: "Titlu secțiune Voluntari",
    secVolunteersSub: "Subtitlu secțiune Voluntari",
    secContactTitle: "Titlu secțiune Contact",
    secContactSub: "Subtitlu secțiune Contact",
    contactCity: "Oraș Contact",
    contactEmail: "Email Contact",
    contactIg: "Link / Text Instagram Contact"
  };

  let state = loadState();
  let calDate = new Date();
  let selectedDayStr = null;
  let flipbookPageIndex = 0;
  let slideshowIndex = 0;
  let slideshowTimer = null;
  let slideshowPaused = false;
  let deferredPwaPrompt = null;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ro[key] || key;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        visibleTables: { ...DEFAULT_STATE.visibleTables, ...(parsed.visibleTables || {}) },
        siteTexts: { ...DEFAULT_STATE.siteTexts, ...(parsed.siteTexts || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Spațiul local este plin; folosește linkuri externe pentru imagini mari.");
    }
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function switchView(viewName) {
    const isGallery = viewName === "gallery";
    document.getElementById("homeView")?.classList.toggle("hidden", isGallery);
    document.getElementById("photoLibraryView")?.classList.toggle("hidden", !isGallery);
    document.querySelectorAll(".nav-view-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.switchView === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyThemeAndA11y() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-font-scale", state.fontScale);
    localStorage.setItem("orizont_theme", state.theme);
    localStorage.setItem("orizont_font_scale", state.fontScale);
  }

  function applyVisibleTablesAndSections() {
    const vt = state.visibleTables || DEFAULT_STATE.visibleTables;
    document.querySelectorAll("[data-section-key]").forEach((sec) => {
      const k = sec.getAttribute("data-section-key");
      sec.classList.toggle("hidden", vt[k] === false);
    });
    document.getElementById("volCardBadge")?.classList.toggle("hidden", vt.badgeChecker === false);
    document.getElementById("volCardLeaderboard")?.classList.toggle("hidden", vt.leaderboard === false);
    document.getElementById("volCardBadges")?.classList.toggle("hidden", vt.badgesBox === false);
    document.getElementById("volCardHof")?.classList.toggle("hidden", vt.hofBox === false);

    document.getElementById("enrollCard")?.classList.toggle("hidden", vt.enrollBox === false);
    document.getElementById("absenceCard")?.classList.toggle("hidden", vt.absenceBox === false);
    document.getElementById("enrollmentsTwoCol")?.classList.toggle(
      "hidden",
      vt.enrollBox === false && vt.absenceBox === false
    );

    document.getElementById("ideaCard")?.classList.toggle("hidden", vt.ideaBox === false);
    document.getElementById("newsletterCard")?.classList.toggle("hidden", vt.newsletterBox === false);
    document.getElementById("ideasTwoCol")?.classList.toggle(
      "hidden",
      vt.ideaBox === false && vt.newsletterBox === false
    );
  }

  function applyEditableTextsLinksAndLanguage() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[state.lang]?.[key]) el.textContent = I18N[state.lang][key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[state.lang]?.[key]) el.placeholder = I18N[state.lang][key];
    });

    document.querySelectorAll("[data-editable-text]").forEach((el) => {
      const key = el.getAttribute("data-editable-text");
      const customVal = state.siteTexts[key];
      if (!customVal) return;
      if (state.lang === "ro" || !el.hasAttribute("data-i18n")) {
        el.textContent = customVal;
      }
    });

    const waAnchor = document.getElementById("whatsappChannelAnchor");
    if (waAnchor) waAnchor.href = state.whatsappUrl || "https://whatsapp.com/channel/";

    const igLink = document.getElementById("contactIgLink");
    if (igLink) igLink.href = state.instagramUrl || "https://www.instagram.com/orizontpascani/";

    const emailLink = document.getElementById("contactEmailLink");
    if (emailLink) emailLink.href = `mailto:${state.siteTexts.contactEmail || "contact@orizontpascani.ro"}`;

    const driveLink = document.getElementById("driveFolderExternalLink");
    if (driveLink) driveLink.href = DRIVE_FOLDER_URL;

    const customLinksGrid = document.getElementById("customLinksGrid");
    if (customLinksGrid) {
      customLinksGrid.innerHTML = (state.customLinks || [])
        .map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="linktree-item">🔗 ${l.label} ↗</a>`
        )
        .join("");
    }

    applyVisibleTablesAndSections();
    renderDailyQuote();
  }

  function renderDailyQuote() {
    const list = DAILY_QUOTES[state.lang] || DAILY_QUOTES.ro;
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const quote = list[dayOfYear % list.length];
    const qText = document.getElementById("dailyQuoteText");
    const qAuthor = document.getElementById("dailyQuoteAuthor");
    const qDate = document.getElementById("quoteDateLabel");
    if (qText) qText.textContent = `„${quote.text}”`;
    if (qAuthor) qAuthor.textContent = `— ${quote.author}`;
    if (qDate) qDate.textContent = now.toLocaleDateString(state.lang === "en" ? "en-GB" : "ro-RO");
  }

  function renderActivities(filter = "all") {
    const grid = document.getElementById("activitiesGrid");
    if (!grid) return;
    const items =
      filter === "all"
        ? state.activities
        : state.activities.filter((a) => a.type === filter);

    if (!items.length) {
      grid.innerHTML = `<div class="empty-state-box">${t("emptyActivities")}</div>`;
    } else {
      grid.innerHTML = items
        .map((act) => {
          const taken = state.enrollments.filter(
            (e) => e.activityId === act.id && e.status !== "Absent"
          ).length;
          return `
            <article class="card activity-card">
              <div>
                <div class="card-meta">
                  <span class="tag tag-gold">${act.type}</span>
                  <span>📅 ${act.date} ${act.time ? "• " + act.time : ""}</span>
                </div>
                <h3 style="margin-top:0.6rem">${act.title}</h3>
                <p class="muted-sm">${act.description || ""}</p>
                <p class="muted-sm">📍 ${act.location} • <strong>${taken}/${act.spots}</strong></p>
              </div>
              <div class="card-actions">
                <a href="#inscrieri" class="btn btn-primary btn-sm select-activity-btn" data-act-id="${act.id}">${t("ctaEnroll")}</a>
                <button type="button" class="btn btn-ghost btn-sm copy-invite-btn" data-act-id="${act.id}">🔗 Link</button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    const opts = state.activities.length
      ? state.activities
          .map((a) => `<option value="${a.id}">${a.title} (${a.date})</option>`)
          .join("")
      : `<option value="">—</option>`;

    const enrSelect = document.getElementById("enrollmentActivitySelect");
    const absSelect = document.getElementById("absenceActivitySelect");
    if (enrSelect) enrSelect.innerHTML = opts;
    if (absSelect) absSelect.innerHTML = opts;

    grid.querySelectorAll(".select-activity-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("home");
        if (enrSelect) enrSelect.value = btn.dataset.actId;
      });
    });

    grid.querySelectorAll(".copy-invite-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const url = `${window.location.origin}${window.location.pathname}?atelier=${encodeURIComponent(
          btn.dataset.actId
        )}#inscrieri`;
        await navigator.clipboard?.writeText(url).catch(() => {});
        showToast("Link copiat!");
      });
    });
  }

  function renderCalendar() {
    const grid = document.getElementById("calendarGrid");
    const label = document.getElementById("currentMonthLabel");
    if (!grid || !label) return;

    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    label.textContent = calDate.toLocaleDateString(
      state.lang === "en" ? "en-GB" : "ro-RO",
      { month: "long", year: "numeric" }
    );

    const firstDay = new Date(year, month, 1).getDay();
    const offset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < offset; i++) {
      cells.push(`<div class="cal-day" style="opacity:0.35"></div>`);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      const hasEv = state.activities.some((a) => a.date === dateStr);
      const isSel = selectedDayStr === dateStr;
      cells.push(`
        <div class="cal-day ${hasEv ? "has-event" : ""} ${
        isSel ? "selected" : ""
      }" data-date="${dateStr}">
          <strong>${d}</strong>
          ${hasEv ? `<span class="event-dot"></span>` : ""}
        </div>
      `);
    }
    grid.innerHTML = cells.join("");

    grid.querySelectorAll(".cal-day[data-date]").forEach((cell) => {
      cell.addEventListener("click", () => {
        selectedDayStr = cell.dataset.date;
        renderCalendar();
        const matches = state.activities.filter((a) => a.date === selectedDayStr);
        const panel = document.getElementById("selectedDayPanel");
        if (!panel) return;
        if (!matches.length) {
          panel.innerHTML = `<h3>${selectedDayStr}</h3><p class="muted">${t("dayDetailsHint")}</p>`;
          return;
        }
        panel.innerHTML =
          `<h3>${selectedDayStr}</h3>` +
          matches
            .map(
              (m) => `
          <div style="margin-bottom:0.8rem">
            <strong>${m.title}</strong> (${m.time || ""})
            <p class="muted-sm">${m.description || ""}<br/>📍 ${m.location}</p>
            <a href="#inscrieri" class="btn btn-primary btn-sm">${t("ctaEnroll")}</a>
          </div>
        `
            )
            .join("");
      });
    });
  }

  function populateAlbumFilters() {
    const evSel = document.getElementById("albumEventFilter");
    const yrSel = document.getElementById("albumYearFilter");
    if (!evSel || !yrSel) return;
    const prevEv = evSel.value || "all";
    const prevYr = yrSel.value || "all";
    const events = [...new Set(state.photos.map((p) => p.event))];
    const years = [...new Set(state.photos.map((p) => p.year))];

    evSel.innerHTML =
      `<option value="all">${t("filterAll")}</option>` +
      events.map((e) => `<option value="${e}">${e}</option>`).join("");
    yrSel.innerHTML =
      `<option value="all">${t("filterAll")}</option>` +
      years.map((y) => `<option value="${y}">${y}</option>`).join("");

    evSel.value = events.includes(prevEv) ? prevEv : "all";
    yrSel.value = years.includes(prevYr) ? prevYr : "all";
  }

  function getFilteredPhotos() {
    const ev = document.getElementById("albumEventFilter")?.value || "all";
    const yr = document.getElementById("albumYearFilter")?.value || "all";
    return state.photos.filter(
      (p) => (ev === "all" || p.event === ev) && (yr === "all" || p.year === yr)
    );
  }

  function renderGallery() {
    const grid = document.getElementById("photoGalleryGrid");
    if (!grid) return;
    const list = getFilteredPhotos();

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state-box">${t("emptyPhotos")}</div>`;
    } else {
      grid.innerHTML = list
        .map(
          (p) => `
        <figure class="collage-tile">
          <img src="${p.url}" alt="${p.title}" loading="lazy" />
          <figcaption class="collage-overlay">
            <strong>${p.title}</strong>
            <div style="font-size:0.78rem;opacity:0.9">${p.event} • ${p.year}</div>
            <div class="reactions-row">
              <button type="button" class="reaction-btn" data-pid="${p.id}" data-r="heart">❤️ ${p.reactions?.heart || 0}</button>
              <button type="button" class="reaction-btn" data-pid="${p.id}" data-r="clap">👏 ${p.reactions?.clap || 0}</button>
              <button type="button" class="reaction-btn" data-pid="${p.id}" data-r="smile">😊 ${p.reactions?.smile || 0}</button>
            </div>
          </figcaption>
        </figure>
      `
        )
        .join("");

      grid.querySelectorAll(".reaction-btn").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const photo = state.photos.find((item) => item.id === btn.dataset.pid);
          if (!photo) return;
          photo.reactions = photo.reactions || { heart: 0, clap: 0, smile: 0 };
          photo.reactions[btn.dataset.r] += 1;
          saveState();
          renderGallery();
        });
      });
    }

    const driveGrid = document.getElementById("driveSyncedGrid");
    if (driveGrid) {
      driveGrid.innerHTML = state.drivePhotos
        .map(
          (dp) => `
        <figure class="collage-tile">
          <img src="${dp.thumbUrl}" alt="${dp.title}" loading="lazy" onerror="this.src='https://placehold.co/600x400/091a36/f5b700?text=Google+Drive+Photo'" />
          <figcaption class="collage-overlay">
            <strong>${dp.title}</strong>
            <div style="margin-top:0.45rem">
              <a href="${dp.viewUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Google Drive ↗</a>
            </div>
          </figcaption>
        </figure>
      `
        )
        .join("");
    }
  }

  async function downloadAlbumZip() {
    const photos = getFilteredPhotos();
    if (!photos.length) return showToast(t("emptyPhotos"));
    if (!window.JSZip) return showToast("JSZip nu este încă încărcat.");
    const zip = new window.JSZip();
    let count = 0;
    for (const p of photos) {
      try {
        const resp = await fetch(p.url);
        if (!resp.ok) continue;
        zip.file(`${p.id}.jpg`, await resp.blob());
        count++;
      } catch {}
    }
    if (!count) {
      return showToast("Imaginile externe blochează descărcarea directă (CORS).");
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "orizont-pascani-album.zip";
    a.click();
  }

  function openSlideshow() {
    const photos = getFilteredPhotos();
    if (!photos.length) return showToast(t("emptyPhotos"));
    slideshowIndex = 0;
    slideshowPaused = false;
    document.getElementById("slideshowModal")?.classList.remove("hidden");
    updateSlide();
    clearInterval(slideshowTimer);
    slideshowTimer = setInterval(() => {
      if (!slideshowPaused) {
        slideshowIndex++;
        updateSlide();
      }
    }, 3500);
  }

  function updateSlide() {
    const photos = getFilteredPhotos();
    if (!photos.length) return;
    const cur = photos[slideshowIndex % photos.length];
    const img = document.getElementById("slideshowImg");
    const cap = document.getElementById("slideshowCaption");
    const cnt = document.getElementById("slideshowCounter");
    if (img) img.src = cur.url;
    if (cap) cap.textContent = `${cur.title} (${cur.event} • ${cur.year})`;
    if (cnt) cnt.textContent = `${(slideshowIndex % photos.length) + 1} / ${photos.length}`;
  }

  function renderMagazineAndArchives() {
    const magGrid = document.getElementById("magazineArticlesGrid");
    if (magGrid) {
      magGrid.innerHTML = state.magazinePages.length
        ? state.magazinePages
            .map(
              (m, idx) => `
          <article class="card">
            <span class="tag tag-gold">Pag. ${idx + 1}</span>
            <h3 style="margin-top:0.5rem">${m.title}</h3>
            <p class="muted-sm">${m.author}</p>
            <p>${m.body}</p>
            ${m.pdfUrl ? `<a href="${m.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">PDF ↗</a>` : ""}
          </article>
        `
            )
            .join("")
        : `<div class="empty-state-box">${t("emptyMagazine")}</div>`;
    }

    const expoGrid = document.getElementById("exhibitionGrid");
    if (expoGrid) {
      expoGrid.innerHTML = state.exhibition.length
        ? state.exhibition
            .map(
              (ex) => `
          <article class="photo-card">
            <img src="${ex.img}" alt="${ex.title}" loading="lazy" />
            <div class="photo-body">
              <strong>${ex.title}</strong>
              <div class="muted-sm">${ex.author} • ${ex.workshop}</div>
            </div>
          </article>
        `
            )
            .join("")
        : `<div class="empty-state-box">${t("emptyExpo")}</div>`;
    }

    const postersGrid = document.getElementById("postersGrid");
    if (postersGrid) {
      postersGrid.innerHTML = state.posters.length
        ? state.posters
            .map(
              (po) => `
          <article class="photo-card">
            <img src="${po.img}" alt="${po.title}" loading="lazy" />
            <div class="photo-body">
              <strong>${po.title}</strong>
              <div class="muted-sm">${po.edition}</div>
            </div>
          </article>
        `
            )
            .join("")
        : `<div class="empty-state-box">${t("emptyPosters")}</div>`;
    }
  }

  function renderFlipbookPage() {
    const sheet = document.getElementById("flipbookSheet");
    const ind = document.getElementById("flipbookPageIndicator");
    if (!sheet || !ind) return;
    if (!state.magazinePages.length) {
      ind.textContent = "0 / 0";
      sheet.innerHTML = `<p class="muted">${t("emptyMagazine")}</p>`;
      return;
    }
    const page = state.magazinePages[flipbookPageIndex % state.magazinePages.length];
    ind.textContent = `${(flipbookPageIndex % state.magazinePages.length) + 1} / ${state.magazinePages.length}`;
    sheet.innerHTML = `
      <h4>${page.title}</h4>
      <p class="muted-sm">${page.author}</p>
      <p>${page.body}</p>
      ${page.pdfUrl ? `<iframe src="${page.pdfUrl}" style="width:100%;height:340px;border:0;margin-top:0.75rem"></iframe>` : ""}
    `;
  }

  function generateSimplePdfBlob(volunteerName, activityTitle) {
    const safeName = String(volunteerName).replace(/[^\x20-\x7E]/g, " ");
    const safeAct = String(activityTitle).replace(/[^\x20-\x7E]/g, " ");
    const stream = `BT /F1 20 Tf 70 680 Td (DIPLOMA DE VOLUNTARIAT - ORIZONT PASCANI) Tj 0 -40 Td /F1 14 Tf (Se acorda lui: ${safeName}) Tj 0 -28 Td (Activitate: ${safeAct}) Tj 0 -28 Td (Data: ${new Date().toISOString().slice(0, 10)}) Tj ET`;
    const pdf = `%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj\n5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\nxref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000241 00000 n \n0000000440 00000 n \ntrailer << /Size 6 /Root 1 0 R >>\nstartxref\n510\n%%EOF`;
    return new Blob([pdf], { type: "application/pdf" });
  }

  function renderVolunteersSection() {
    const lb = document.getElementById("monthlyLeaderboardList");
    if (lb) {
      const sorted = [...state.volunteers].sort((a, b) => b.monthCount - a.monthCount);
      lb.innerHTML = sorted.length
        ? sorted
            .map((v) => `<li><strong>${v.name}</strong> (${v.code}) — <strong>${v.monthCount}</strong></li>`)
            .join("")
        : `<p class="muted-sm">${t("emptyVolunteers")}</p>`;
    }

    const badgesEl = document.getElementById("badgesShowcase");
    if (badgesEl) {
      const allBadges = state.customBadges || [];
      badgesEl.innerHTML = allBadges.length
        ? allBadges.map((b) => `<span class="skill-badge">🏅 ${b}</span>`).join("")
        : `<p class="muted-sm">—</p>`;
    }

    const hofEl = document.getElementById("hallOfFameList");
    if (hofEl) {
      const hof = state.volunteers.filter((v) => v.activities >= 10);
      hofEl.innerHTML = hof.length
        ? hof
            .map((v) => {
              const tier = v.activities >= 50 ? "50+" : v.activities >= 20 ? "20+" : "10+";
              return `<div class="hof-chip">🌟 <strong>${v.name}</strong> (${tier} — ${v.activities})</div>`;
            })
            .join("")
        : `<p class="muted-sm">${t("emptyVolunteers")}</p>`;
    }
  }

  function lookupBadge() {
    const q = (document.getElementById("badgeLookupInput")?.value || "").trim().toLowerCase();
    const box = document.getElementById("badgeLookupResult");
    if (!box) return;
    const found = state.volunteers.find(
      (v) => v.code.toLowerCase() === q || v.name.toLowerCase().includes(q)
    );
    if (!found) {
      box.innerHTML = `<p class="muted-sm">${t("emptyVolunteers")}</p>`;
      return;
    }
    box.innerHTML = `
      <div class="card" style="background:var(--surface-alt);margin-top:0.75rem">
        <strong>${found.name}</strong> • <code>${found.code}</code> • <em>${found.role}</em>
        <p class="muted-sm">Total: <strong>${found.activities}</strong> | Insigne: ${(found.badges || []).join(", ") || "—"}</p>
        <p class="muted-sm">Pașaport: ${(found.history || []).join(", ") || "—"}</p>
        <button type="button" id="downloadCertBtn" class="btn btn-gold btn-sm">📄 Diplomă PDF</button>
      </div>
    `;
    document.getElementById("downloadCertBtn")?.addEventListener("click", () => {
      const blob = generateSimplePdfBlob(
        found.name,
        (found.history && found.history[0]) || "Voluntariat Orizont"
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `Diploma-${found.code}.pdf`;
      a.click();
    });
  }

  function renderQuiz() {
    const container = document.getElementById("volunteerQuizContainer");
    if (!container) return;
    const isEn = state.lang === "en";
    const questions = isEn
      ? [
          {
            q: "1. What do you enjoy most?",
            opts: [
              { t: "Drawing & posters", r: "Artist" },
              { t: "Nature & park cleanup", r: "Ecologist" },
              { t: "Team coordination", r: "Organizator" }
            ]
          },
          {
            q: "2. How do you welcome a new friend?",
            opts: [
              { t: "Invite them to create", r: "Artist" },
              { t: "Show them eco-games", r: "Ecologist" },
              { t: "Explain & encourage", r: "Spirit de Echipă" }
            ]
          }
        ]
      : [
          {
            q: "1. Ce îți place cel mai mult la o activitate?",
            opts: [
              { t: "Pictură, afișe și creație", r: "Artist" },
              { t: "Natura, parcul și ecologia", r: "Ecologist" },
              { t: "Coordonarea echipei și idei noi", r: "Organizator" }
            ]
          },
          {
            q: "2. Cum ajuți un coleg nou?",
            opts: [
              { t: "Îl implic într-un joc creativ", r: "Artist" },
              { t: "Îi arăt cum sortăm / plantăm", r: "Ecologist" },
              { t: "Îi explic pașii și îl încurajez", r: "Spirit de Echipă" }
            ]
          }
        ];

    container.innerHTML =
      questions
        .map(
          (item, idx) => `
      <div style="margin-bottom:0.85rem">
        <strong>${item.q}</strong>
        <div class="filter-pills" style="margin-top:0.4rem">
          ${item.opts
            .map(
              (o) =>
                `<button type="button" class="chip quiz-opt" data-q="${idx}" data-role="${o.r}">${o.t}</button>`
            )
            .join("")}
        </div>
      </div>
    `
        )
        .join("") +
      `<button type="button" id="finishQuizBtn" class="btn btn-primary btn-sm">${
        isEn ? "See my result" : "Vezi rezultatul meu"
      }</button>`;

    const answers = {};
    container.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        container
          .querySelectorAll(`.quiz-opt[data-q="${btn.dataset.q}"]`)
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        answers[btn.dataset.q] = btn.dataset.role;
      });
    });

    document.getElementById("finishQuizBtn")?.addEventListener("click", () => {
      const role = answers["0"] || "Spirit de Echipă";
      const resBox = document.getElementById("volunteerQuizResult");
      if (!resBox) return;
      resBox.classList.remove("hidden");
      resBox.innerHTML = `<div class="card" style="background:var(--gold-soft);color:var(--navy);margin-top:0.85rem"><strong>${
        isEn ? "Your Volunteer Profile:" : "Profilul tău de voluntar:"
      } ${role}!</strong></div>`;
    });
  }

  function runGlobalSearch(query) {
    const panel = document.getElementById("searchResultsPanel");
    const clearBtn = document.getElementById("clearSearchBtn");
    if (!panel || !clearBtn) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      panel.classList.add("hidden");
      clearBtn.classList.add("hidden");
      return;
    }
    clearBtn.classList.remove("hidden");
    const actHits = state.activities.filter((a) => a.title.toLowerCase().includes(q));
    const photoHits = state.photos.filter(
      (p) => p.title.toLowerCase().includes(q) || p.event.toLowerCase().includes(q)
    );
    const magHits = state.magazinePages.filter((m) => m.title.toLowerCase().includes(q));
    const volHits = state.volunteers.filter(
      (v) => v.name.toLowerCase().includes(q) || v.code.toLowerCase().includes(q)
    );

    panel.classList.remove("hidden");
    panel.innerHTML = `
      <p class="muted-sm"><strong>Activități:</strong> ${actHits.map((a) => a.title).join(", ") || "—"}</p>
      <p class="muted-sm"><strong>Poze:</strong> ${photoHits.map((p) => p.title).join(", ") || "—"}</p>
      <p class="muted-sm"><strong>Revistă:</strong> ${magHits.map((m) => m.title).join(", ") || "—"}</p>
      <p class="muted-sm"><strong>Voluntari:</strong> ${volHits.map((v) => `${v.name} (${v.code})`).join(", ") || "—"}</p>
    `;
  }

  function drawSimpleQr(canvas, text) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#091a36";
    const size = 21;
    const cell = Math.floor((canvas.width - 20) / size);
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isFinder =
          (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);
        const bit = isFinder
          ? r === 0 || r === 4 || c === 0 || c === 4 || (r >= 1 && r <= 3 && c >= 1 && c <= 3)
            ? 1
            : 0
          : (hash + r * 17 + c * 31) % 3 === 0
          ? 1
          : 0;
        if (bit) ctx.fillRect(10 + c * cell, 10 + r * cell, cell - 1, cell - 1);
      }
    }
  }

  function initMemoryGame() {
    const emojis = ["☀️", "🧭", "🎨", "🌱", "🎭", "🏅"];
    const deck = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    const board = document.getElementById("memoryBoard");
    if (!board) return;
    let first = null,
      lock = false,
      moves = 0,
      matches = 0;
    document.getElementById("memoryMoves").textContent = "0";
    document.getElementById("memoryMatches").textContent = "0";
    board.innerHTML = deck
      .map(
        (sym, idx) =>
          `<button type="button" class="memory-tile" data-idx="${idx}" data-sym="${sym}">?</button>`
      )
      .join("");
    board.querySelectorAll(".memory-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (
          lock ||
          tile.classList.contains("revealed") ||
          tile.classList.contains("matched")
        )
          return;
        tile.textContent = tile.dataset.sym;
        tile.classList.add("revealed");
        if (!first) {
          first = tile;
          return;
        }
        moves++;
        document.getElementById("memoryMoves").textContent = String(moves);
        if (first.dataset.sym === tile.dataset.sym) {
          first.classList.add("matched");
          tile.classList.add("matched");
          matches++;
          document.getElementById("memoryMatches").textContent = String(matches);
          first = null;
        } else {
          lock = true;
          const prev = first;
          first = null;
          setTimeout(() => {
            prev.textContent = "?";
            tile.textContent = "?";
            prev.classList.remove("revealed");
            tile.classList.remove("revealed");
            lock = false;
          }, 600);
        }
      });
    });
  }

  function initEcoGame() {
    const rounds = [
      { item: "🥤 Sticlă PET curată din parc", answer: "Reciclare" },
      { item: "🍎 Coji de măr din gustarea de tabără", answer: "Compost" },
      { item: "🖍️ Sacoșă textilă pictată de copii", answer: "Reutilizare" },
      { item: "📰 Ziar vechi din atelierul de revistă", answer: "Reciclare" },
      { item: "🍂 Frunze uscate strânse la ecologizare", answer: "Compost" },
      { item: "🫙 Borcan refolosit pentru pensule", answer: "Reutilizare" }
    ];
    let idx = 0,
      score = 0;
    const stage = document.getElementById("ecoGameStage");
    const scoreEl = document.getElementById("ecoScore");
    const roundEl = document.getElementById("ecoRound");
    if (!stage || !scoreEl || !roundEl) return;

    function renderRound() {
      scoreEl.textContent = String(score);
      roundEl.textContent = String(Math.min(idx + 1, rounds.length));
      if (idx >= rounds.length) {
        stage.innerHTML = `<h4>🎉 Ai terminat! Scor final: ${score} / ${rounds.length * 10} puncte de voluntar!</h4>`;
        return;
      }
      const cur = rounds[idx];
      stage.innerHTML = `
        <h4>${cur.item}</h4>
        <div class="game-choices">
          ${["Reciclare", "Compost", "Reutilizare"]
            .map(
              (opt) =>
                `<button type="button" class="btn btn-primary eco-opt-btn" data-opt="${opt}">${opt}</button>`
            )
            .join("")}
        </div>
      `;
      stage.querySelectorAll(".eco-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          if (b.dataset.opt === cur.answer) {
            score += 10;
            showToast("+10 puncte! Alegere excelentă!");
          } else {
            showToast(`Răspuns corect: ${cur.answer}`);
          }
          idx++;
          renderRound();
        });
      });
    }
    renderRound();
  }

  function initMissionGame() {
    const missions = [
      {
        title: "Misiunea 1: Pregătești un atelier de pictură pentru 15 copii.",
        options: [
          { label: "Pregătesc șorțuri, acuarele și apă din timp", xp: 25 },
          { label: "Aștept să înceapă atelierul fără pregătiri", xp: 5 }
        ]
      },
      {
        title: "Misiunea 2: Un copil nou este timid la începutul jocului.",
        options: [
          { label: "Îi prezint echipa și îi dau un rol distractiv", xp: 30 },
          { label: "Îl las singur până se obișnuiește", xp: 5 }
        ]
      },
      {
        title: "Misiunea 3: La finalul activității rămân materiale.",
        options: [
          { label: "Sortăm, curățăm și notăm în pașaportul echipei", xp: 35 },
          { label: "Plecăm fără să strângem", xp: 0 }
        ]
      }
    ];
    let step = 0,
      xp = 0;
    const stage = document.getElementById("missionGameStage");
    const xpEl = document.getElementById("missionXp");
    if (!stage || !xpEl) return;

    function renderStep() {
      xpEl.textContent = String(xp);
      if (step >= missions.length) {
        const rank = xp >= 75 ? "Coordonator Junior Orizont" : "Voluntar în Formare";
        stage.innerHTML = `<h4>🏆 Misiuni încheiate! Ai strâns ${xp} XP — Titlu: <strong>${rank}</strong></h4>`;
        return;
      }
      const m = missions[step];
      stage.innerHTML = `
        <h4>${m.title}</h4>
        <div class="game-choices">
          ${m.options
            .map(
              (o, i) =>
                `<button type="button" class="btn btn-gold mission-opt-btn" data-idx="${i}">${o.label} (+${o.xp} XP)</button>`
            )
            .join("")}
        </div>
      `;
      stage.querySelectorAll(".mission-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const picked = m.options[Number(b.dataset.idx)];
          xp += picked.xp;
          step++;
          renderStep();
        });
      });
    }
    renderStep();
  }

  function renderAdminDashboard() {
    const toggleGrid = document.getElementById("adminSectionsToggleGrid");
    if (toggleGrid) {
      toggleGrid.innerHTML = SECTION_TOGGLES.map((item) => {
        const checked = state.visibleTables[item.key] !== false ? "checked" : "";
        return `
          <label class="toggle-item">
            <input type="checkbox" data-section-toggle="${item.key}" ${checked} />
            <span>${item.label}</span>
          </label>
        `;
      }).join("");
    }

    const textGrid = document.getElementById("adminTextFieldsGrid");
    if (textGrid) {
      textGrid.innerHTML = Object.entries(EDITABLE_FIELD_LABELS)
        .map(
          ([key, label]) => `
        <label style="display:grid;gap:0.25rem;font-size:0.84rem;font-weight:600">
          ${label}
          <input type="text" data-admin-text-key="${key}" value="${String(
            state.siteTexts[key] || ""
          ).replace(/"/g, "&quot;")}" />
        </label>
      `
        )
        .join("");
    }
    const waInp = document.getElementById("adminWhatsappInput");
    if (waInp) waInp.value = state.whatsappUrl || "";
    const igInp = document.getElementById("adminInstagramUrlInput");
    if (igInp) igInp.value = state.instagramUrl || "";

    document.getElementById("adminCustomLinksList").innerHTML =
      (state.customLinks || [])
        .map(
          (l, idx) => `
        <div class="hof-chip">
          <span>🔗 <strong>${l.label}</strong> — <a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.url}</a></span>
          <button type="button" class="btn btn-danger btn-sm" data-del-link="${idx}">Șterge</button>
        </div>
      `
        )
        .join("") || "<p class='muted-sm'>Niciun link suplimentar.</p>";

    document.getElementById("adminCustomBadgesList").innerHTML = (state.customBadges || [])
      .map(
        (b, idx) => `
      <span class="skill-badge">
        🏅 <strong>${b}</strong>
        <button type="button" class="btn btn-danger btn-sm" data-del-badge="${idx}">✕</button>
      </span>
    `
      )
      .join("");

    document.getElementById("adminActivitiesManageList").innerHTML =
      state.activities
        .map(
          (a, idx) => `
        <div class="hof-chip">
          <span><strong>${a.title}</strong> (${a.type}) — ${a.date} ${a.time || ""} • ${a.location}</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-act="${idx}">Șterge</button>
        </div>
      `
        )
        .join("") || "<p class='muted-sm'>Nicio activitate.</p>";

    document.getElementById("adminPhotosManageList").innerHTML =
      state.photos
        .map(
          (p, idx) => `
        <div class="hof-chip">
          <span>📸 <strong>${p.title}</strong> (${p.event} • ${p.year})</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-photo="${idx}">Șterge</button>
        </div>
      `
        )
        .join("") +
      state.drivePhotos
        .map(
          (dp, idx) => `
        <div class="hof-chip">
          <span>☁️ Drive: <strong>${dp.title}</strong></span>
          <button type="button" class="btn btn-danger btn-sm" data-del-drive="${idx}">Șterge</button>
        </div>
      `
        )
        .join("");

    document.getElementById("adminMagazineManageList").innerHTML = state.magazinePages
      .map(
        (m, idx) => `
        <div class="hof-chip">
          <span>📖 <strong>${m.title}</strong> (${m.author})</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-mag="${idx}">Șterge</button>
        </div>
      `
      )
      .join("");

    document.getElementById("adminExpoManageList").innerHTML = state.exhibition
      .map(
        (ex, idx) => `
        <div class="hof-chip">
          <span>🎨 <strong>${ex.title}</strong> (${ex.author})</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-expo="${idx}">Șterge</button>
        </div>
      `
      )
      .join("");

    document.getElementById("adminPostersManageList").innerHTML = state.posters
      .map(
        (po, idx) => `
        <div class="hof-chip">
          <span>📌 <strong>${po.title}</strong> (${po.edition})</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-poster="${idx}">Șterge</button>
        </div>
      `
      )
      .join("");

    document.getElementById("adminVolunteersManageList").innerHTML = state.volunteers
      .map(
        (v, idx) => `
        <div class="hof-chip">
          <span>🏅 <strong>${v.name}</strong> (${v.code}) — ${v.activities} activități</span>
          <button type="button" class="btn btn-danger btn-sm" data-del-vol="${idx}">Șterge</button>
        </div>
      `
      )
      .join("");

    document.getElementById("adminEnrollmentsList").innerHTML =
      state.enrollments
        .map((e, idx) => {
          const act = state.activities.find((a) => a.id === e.activityId);
          return `<div class="hof-chip"><span><strong>${e.fullName}</strong> (${e.age}) • ${
            act ? act.title : ""
          } • ${e.contact} • <em>${e.status}</em></span><button type="button" class="btn btn-danger btn-sm" data-del-enr="${idx}">Șterge</button></div>`;
        })
        .join("") || "<p class='muted-sm'>Nicio înscriere.</p>";

    document.getElementById("adminIdeasAndBugs").innerHTML =
      `<div><strong>Idei (${state.ideas.length}):</strong> ${
        state.ideas.map((i) => `${i.author}: ${i.ideaText}`).join(" | ") || "—"
      }</div>` +
      `<div><strong>Rapoarte (${state.bugReports.length}):</strong> ${
        state.bugReports.map((b) => b.bugDesc).join(" | ") || "—"
      }</div>`;

    document.querySelectorAll("[data-del-link]").forEach((b) =>
      b.addEventListener("click", () => {
        state.customLinks.splice(Number(b.dataset.delLink), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-badge]").forEach((b) =>
      b.addEventListener("click", () => {
        state.customBadges.splice(Number(b.dataset.delBadge), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-act]").forEach((b) =>
      b.addEventListener("click", () => {
        state.activities.splice(Number(b.dataset.delAct), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-photo]").forEach((b) =>
      b.addEventListener("click", () => {
        state.photos.splice(Number(b.dataset.delPhoto), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-drive]").forEach((b) =>
      b.addEventListener("click", () => {
        state.drivePhotos.splice(Number(b.dataset.delDrive), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-mag]").forEach((b) =>
      b.addEventListener("click", () => {
        state.magazinePages.splice(Number(b.dataset.delMag), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-expo]").forEach((b) =>
      b.addEventListener("click", () => {
        state.exhibition.splice(Number(b.dataset.delExpo), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-poster]").forEach((b) =>
      b.addEventListener("click", () => {
        state.posters.splice(Number(b.dataset.delPoster), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-vol]").forEach((b) =>
      b.addEventListener("click", () => {
        state.volunteers.splice(Number(b.dataset.delVol), 1);
        refreshAll();
      })
    );
    document.querySelectorAll("[data-del-enr]").forEach((b) =>
      b.addEventListener("click", () => {
        state.enrollments.splice(Number(b.dataset.delEnr), 1);
        refreshAll();
      })
    );
  }

  function fileToDataUrl(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
    });
  }

  function extractDriveFileId(url) {
    const m =
      String(url).match(/\/d\/([a-zA-Z0-9_-]+)/) ||
      String(url).match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return m ? m[1] : null;
  }

  function refreshAll() {
    saveState();
    applyEditableTextsLinksAndLanguage();
    renderActivities();
    renderCalendar();
    populateAlbumFilters();
    renderGallery();
    renderMagazineAndArchives();
    renderVolunteersSection();
    renderQuiz();
    if (state.adminLoggedIn) renderAdminDashboard();
  }

  function exportEnrollmentsCsv() {
    const rows = [["Nume", "Varsta", "Contact", "Activitate", "Status"]];
    state.enrollments.forEach((e) => {
      const act = state.activities.find((a) => a.id === e.activityId);
      rows.push([e.fullName, e.age, e.contact, act ? act.title : e.activityId, e.status]);
    });
    const csv =
      "\uFEFF" +
      rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    a.download = "inscrieri-orizont-pascani.csv";
    a.click();
  }

  function syncAdminView() {
    document.getElementById("adminLoginBox")?.classList.toggle("hidden", state.adminLoggedIn);
    document.getElementById("adminDashboardBox")?.classList.toggle("hidden", !state.adminLoggedIn);
    if (state.adminLoggedIn) renderAdminDashboard();
  }

  function openDrawer() {
    document.getElementById("sideDrawer")?.classList.add("open");
    document.getElementById("drawerBackdrop")?.classList.remove("hidden");
  }

  function closeDrawer() {
    document.getElementById("sideDrawer")?.classList.remove("open");
    document.getElementById("drawerBackdrop")?.classList.add("hidden");
  }

  function initScrollReveal() {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("visible");
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
  }

  function bindEvents() {
    document.getElementById("sidebarToggleBtn")?.addEventListener("click", openDrawer);
    document.getElementById("closeDrawerBtn")?.addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop")?.addEventListener("click", closeDrawer);

    document.querySelectorAll("[data-switch-view]").forEach((el) => {
      el.addEventListener("click", () => {
        switchView(el.dataset.switchView);
        closeDrawer();
      });
    });

    document.querySelectorAll("[data-view-target='home']").forEach((el) => {
      el.addEventListener("click", () => {
        switchView("home");
        closeDrawer();
      });
    });

    document.getElementById("quickAdminPhotoBtn")?.addEventListener("click", () => {
      document.getElementById("adminModal")?.classList.remove("hidden");
      syncAdminView();
      if (state.adminLoggedIn) {
        document.querySelector("[data-admin-tab='tabPhotos']")?.click();
      }
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyThemeAndA11y();
    });

    document.getElementById("a11yToggleBtn")?.addEventListener("click", () => {
      state.fontScale = state.fontScale === "normal" ? "large" : "normal";
      applyThemeAndA11y();
    });

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      state.lang = state.lang === "ro" ? "en" : "ro";
      refreshAll();
    });

    document.getElementById("printBtn")?.addEventListener("click", () => window.print());

    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      runGlobalSearch(e.target.value);
    });
    document.getElementById("clearSearchBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("globalSearchInput");
      if (inp) inp.value = "";
      runGlobalSearch("");
    });

    document.querySelectorAll("#activityFilterPills .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#activityFilterPills .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderActivities(chip.dataset.filter);
      });
    });

    document.getElementById("prevMonthBtn")?.addEventListener("click", () => {
      calDate = new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1);
      renderCalendar();
    });
    document.getElementById("nextMonthBtn")?.addEventListener("click", () => {
      calDate = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1);
      renderCalendar();
    });

    document.getElementById("albumEventFilter")?.addEventListener("change", renderGallery);
    document.getElementById("albumYearFilter")?.addEventListener("change", renderGallery);
    document.getElementById("downloadAlbumZipBtn")?.addEventListener("click", downloadAlbumZip);
    document.getElementById("startSlideshowBtn")?.addEventListener("click", openSlideshow);

    document.getElementById("toggleSlideshowPlayBtn")?.addEventListener("click", (e) => {
      slideshowPaused = !slideshowPaused;
      e.target.textContent = slideshowPaused ? "▶ Continuă" : "⏸ Pauză";
    });
    document.getElementById("closeSlideshowBtn")?.addEventListener("click", () => {
      clearInterval(slideshowTimer);
      document.getElementById("slideshowModal")?.classList.add("hidden");
    });

    document.getElementById("openFlipbookModalBtn")?.addEventListener("click", () => {
      flipbookPageIndex = 0;
      renderFlipbookPage();
      document.getElementById("flipbookModal")?.classList.remove("hidden");
    });
    document.getElementById("prevPageBtn")?.addEventListener("click", () => {
      flipbookPageIndex = Math.max(0, flipbookPageIndex - 1);
      renderFlipbookPage();
    });
    document.getElementById("nextPageBtn")?.addEventListener("click", () => {
      flipbookPageIndex++;
      renderFlipbookPage();
    });

    document.getElementById("badgeLookupBtn")?.addEventListener("click", lookupBadge);

    document.getElementById("enrollmentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const code = "ORZ-" + Math.floor(100 + Math.random() * 900);
      const entry = {
        id: "enr-" + Date.now(),
        code,
        fullName: String(fd.get("fullName") || "").trim(),
        age: Number(fd.get("age")),
        contact: String(fd.get("contact") || "").trim(),
        activityId: String(fd.get("activityId") || ""),
        status: "Confirmat"
      };
      state.enrollments.push(entry);
      saveState();
      const preview = document.getElementById("latestBadgePreview");
      if (preview) {
        preview.classList.remove("hidden");
        preview.innerHTML = `<div class="card" style="background:var(--gold-soft);color:var(--navy);margin-top:0.85rem">✅ Înscriere confirmată pentru <strong>${entry.fullName}</strong>! Cod Ecuson: <strong>${code}</strong></div>`;
      }
      e.target.reset();
      refreshAll();
      showToast("Înscriere înregistrată!");
    });

    document.getElementById("absenceForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ident = String(fd.get("identifier") || "").trim().toLowerCase();
      const actId = String(fd.get("activityId") || "");
      const found = state.enrollments.find(
        (en) =>
          (en.fullName.toLowerCase().includes(ident) || en.code.toLowerCase() === ident) &&
          (!actId || en.activityId === actId)
      );
      if (found) found.status = "Absent";
      saveState();
      const msg = document.getElementById("absenceStatusMsg");
      if (msg) msg.textContent = "Absența a fost înregistrată.";
      e.target.reset();
      refreshAll();
    });

    document.getElementById("ideaForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.ideas.push({
        author: String(fd.get("author") || "Anonim").trim(),
        ideaText: String(fd.get("ideaText") || "").trim()
      });
      saveState();
      const fb = document.getElementById("ideaFeedback");
      if (fb) fb.textContent = "Mulțumim! Ideea a ajuns în panoul coordonatorilor.";
      e.target.reset();
    });

    document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.newsletterSubscribers.push(String(fd.get("email") || "").trim());
      saveState();
      const fb = document.getElementById("newsletterFeedback");
      if (fb) fb.textContent = "Te-ai abonat cu succes la newsletter!";
      e.target.reset();
    });

    const openQrModal = () => {
      const shareInp = document.getElementById("shareUrlInput");
      if (shareInp) shareInp.value = window.location.href;
      drawSimpleQr(document.getElementById("qrCanvas"), window.location.href);
      document.getElementById("qrModal")?.classList.remove("hidden");
    };
    document.getElementById("openShareQrBtn")?.addEventListener("click", openQrModal);
    document.getElementById("linktreeQrBtn")?.addEventListener("click", openQrModal);
    document.getElementById("copyShareUrlBtn")?.addEventListener("click", async () => {
      await navigator.clipboard?.writeText(window.location.href).catch(() => {});
      showToast("Link copiat!");
    });

    const openPrivacy = () => {
      closeDrawer();
      document.getElementById("privacyModal")?.classList.remove("hidden");
    };
    document.getElementById("openPrivacyModalBtn")?.addEventListener("click", openPrivacy);
    document.getElementById("footerPrivacyBtn")?.addEventListener("click", openPrivacy);
    document.getElementById("drawerOpenPrivacyBtn")?.addEventListener("click", openPrivacy);

    const openBug = () => {
      closeDrawer();
      document.getElementById("bugModal")?.classList.remove("hidden");
    };
    document.getElementById("openBugModalBtn")?.addEventListener("click", openBug);
    document.getElementById("footerBugBtn")?.addEventListener("click", openBug);
    document.getElementById("drawerOpenBugBtn")?.addEventListener("click", openBug);

    document.getElementById("bugReportForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.bugReports.push({ bugDesc: String(fd.get("bugDesc") || "").trim() });
      saveState();
      const fb = document.getElementById("bugReportFeedback");
      if (fb) fb.textContent = "Raport trimis către echipa tehnică!";
      e.target.reset();
    });

    const openMemory = () => {
      closeDrawer();
      initMemoryGame();
      document.getElementById("memoryModal")?.classList.remove("hidden");
    };
    document.getElementById("footerMemoryBtn")?.addEventListener("click", openMemory);
    document.getElementById("drawerOpenMemoryBtn")?.addEventListener("click", openMemory);
    document.getElementById("restartMemoryBtn")?.addEventListener("click", initMemoryGame);

    const openEcoGame = () => {
      closeDrawer();
      initEcoGame();
      document.getElementById("ecoGameModal")?.classList.remove("hidden");
    };
    document.getElementById("footerEcoGameBtn")?.addEventListener("click", openEcoGame);
    document.getElementById("drawerOpenEcoGameBtn")?.addEventListener("click", openEcoGame);
    document.getElementById("restartEcoGameBtn")?.addEventListener("click", initEcoGame);

    const openMissionGame = () => {
      closeDrawer();
      initMissionGame();
      document.getElementById("missionGameModal")?.classList.remove("hidden");
    };
    document.getElementById("footerMissionGameBtn")?.addEventListener("click", openMissionGame);
    document.getElementById("drawerOpenMissionGameBtn")?.addEventListener("click", openMissionGame);
    document.getElementById("restartMissionGameBtn")?.addEventListener("click", initMissionGame);

    document.getElementById("nextQuoteBtn")?.addEventListener("click", () => {
      const list = DAILY_QUOTES[state.lang] || DAILY_QUOTES.ro;
      const pick = list[Math.floor(Math.random() * list.length)];
      document.getElementById("dailyQuoteText").textContent = `„${pick.text}”`;
      document.getElementById("dailyQuoteAuthor").textContent = `— ${pick.author}`;
    });
    document.getElementById("copyQuoteBtn")?.addEventListener("click", async () => {
      const txt = document.getElementById("dailyQuoteText")?.textContent || "";
      await navigator.clipboard?.writeText(txt).catch(() => {});
      showToast("Citat copiat!");
    });

    document.getElementById("enablePushBtn")?.addEventListener("click", async () => {
      if (!("Notification" in window)) return showToast("Browserul nu suportă notificări.");
      const perm = await Notification.requestPermission();
      showToast(perm === "granted" ? "Notificări activate!" : "Permisiune refuzată.");
    });

    document.querySelectorAll(".close-modal").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.close)?.classList.add("hidden");
      });
    });

    // ADMIN EVENTS
    document.getElementById("openAdminBtn")?.addEventListener("click", () => {
      document.getElementById("adminModal")?.classList.remove("hidden");
      syncAdminView();
    });

    document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (document.getElementById("adminEmail")?.value || "").trim().toLowerCase();
      const pass = document.getElementById("adminPassword")?.value || "";
      if (email === "admin@orizontpascani.ro" && pass === "@@orizont2026AdmiN210001") {
        state.adminLoggedIn = true;
        saveState();
        syncAdminView();
        showToast("Autentificat în Panoul Admin!");
      } else {
        showToast("Email sau parolă incorectă.");
      }
    });

    document.getElementById("adminLogoutBtn")?.addEventListener("click", () => {
      state.adminLoggedIn = false;
      saveState();
      syncAdminView();
    });

    document.querySelectorAll("#adminTabsBar .chip").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        document.querySelectorAll("#adminTabsBar .chip").forEach((c) => c.classList.remove("active"));
        tabBtn.classList.add("active");
        document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.add("hidden"));
        document.getElementById(tabBtn.dataset.adminTab)?.classList.remove("hidden");
      });
    });

    document.getElementById("saveSectionsVisibilityBtn")?.addEventListener("click", () => {
      document.querySelectorAll("[data-section-toggle]").forEach((cb) => {
        state.visibleTables[cb.dataset.sectionToggle] = cb.checked;
      });
      refreshAll();
      showToast("Tabelele și secțiunile au fost actualizate!");
    });

    document.getElementById("saveSiteTextsBtn")?.addEventListener("click", () => {
      document.querySelectorAll("[data-admin-text-key]").forEach((inp) => {
        state.siteTexts[inp.dataset.adminTextKey] = inp.value;
      });
      const wa = document.getElementById("adminWhatsappInput")?.value.trim();
      const ig = document.getElementById("adminInstagramUrlInput")?.value.trim();
      if (wa) state.whatsappUrl = wa;
      if (ig) state.instagramUrl = ig;
      refreshAll();
      showToast("Toate textele și linkurile au fost salvate!");
    });

    document.getElementById("addCustomLinkForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.customLinks.push({
        label: String(fd.get("label") || "").trim(),
        url: String(fd.get("url") || "").trim()
      });
      e.target.reset();
      refreshAll();
      showToast("Link direct adăugat!");
    });

    document.getElementById("addCustomBadgeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("customBadgeNameInput");
      const name = String(inp?.value || "").trim();
      if (!name) return;
      if (!state.customBadges.includes(name)) state.customBadges.push(name);
      inp.value = "";
      refreshAll();
      showToast("Insignă nouă creată!");
    });

    document.getElementById("addActivityForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.activities.push({
        id: "act-" + Date.now(),
        title: String(fd.get("title") || "").trim(),
        type: String(fd.get("type") || "Atelier"),
        date: String(fd.get("date") || ""),
        time: String(fd.get("time") || ""),
        spots: Number(fd.get("spots") || 25),
        location: String(fd.get("location") || "Pașcani"),
        description: String(fd.get("description") || "")
      });
      e.target.reset();
      refreshAll();
      showToast("Activitate adăugată în site și orar!");
    });

    document.getElementById("addPhotoForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const title = String(fd.get("title") || "Fotografie Orizont").trim();
      const event = String(fd.get("event") || "General").trim();
      const year = String(fd.get("year") || "2026").trim();
      const url = String(fd.get("url") || "").trim();
      const files = document.getElementById("photoFileUploadInput")?.files;

      if (url) {
        state.photos.push({
          id: "ph-" + Date.now(),
          title,
          event,
          year,
          url,
          reactions: { heart: 0, clap: 0, smile: 0 }
        });
      }
      if (files && files.length) {
        for (const f of files) {
          const dataUrl = await fileToDataUrl(f);
          state.photos.push({
            id: "ph-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
            title: title || f.name,
            event,
            year,
            url: dataUrl,
            reactions: { heart: 0, clap: 0, smile: 0 }
          });
        }
      }
      e.target.reset();
      refreshAll();
      showToast("Pozele au fost adăugate în colajul foto!");
    });

    document.getElementById("addDrivePhotoForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const title = String(fd.get("title") || "Google Drive Photo").trim();
      const driveUrl = String(fd.get("driveUrl") || "").trim();
      const id = extractDriveFileId(driveUrl);
      state.drivePhotos.push({
        id: "drv-" + Date.now(),
        title,
        viewUrl: driveUrl,
        thumbUrl: id
          ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000`
          : driveUrl
      });
      e.target.reset();
      refreshAll();
      showToast("Poză conectată în Tabloul Google Drive!");
    });

    document.getElementById("addMagazineForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let pdfUrl = String(fd.get("pdfUrl") || "").trim();
      const pdfFile = document.getElementById("magazinePdfFileInput")?.files?.[0];
      if (pdfFile) pdfUrl = await fileToDataUrl(pdfFile);
      state.magazinePages.push({
        title: String(fd.get("title") || "").trim(),
        author: String(fd.get("author") || "").trim(),
        body: String(fd.get("body") || "").trim(),
        pdfUrl
      });
      e.target.reset();
      refreshAll();
      showToast("Articol / PDF adăugat în Revistă!");
    });

    document.getElementById("addExpoForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let img = String(fd.get("img") || "").trim();
      const file = document.getElementById("expoFileInput")?.files?.[0];
      if (file) img = await fileToDataUrl(file);
      state.exhibition.push({
        title: String(fd.get("title") || "").trim(),
        author: String(fd.get("author") || "").trim(),
        workshop: String(fd.get("workshop") || "").trim(),
        img
      });
      e.target.reset();
      refreshAll();
      showToast("Lucrare adăugată în Expoziție!");
    });

    document.getElementById("addPosterForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let img = String(fd.get("img") || "").trim();
      const file = document.getElementById("posterFileInput")?.files?.[0];
      if (file) img = await fileToDataUrl(file);
      state.posters.push({
        title: String(fd.get("title") || "").trim(),
        edition: String(fd.get("edition") || "").trim(),
        img
      });
      e.target.reset();
      refreshAll();
      showToast("Afiș adăugat în Arhivă!");
    });

    document.getElementById("addVolunteerForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const code = String(fd.get("code") || "").trim();
      const vol = {
        code,
        name: String(fd.get("name") || "").trim(),
        role: String(fd.get("role") || "Voluntar").trim(),
        activities: Number(fd.get("activities") || 1),
        monthCount: Number(fd.get("monthCount") || 1),
        badges: String(fd.get("badges") || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        history: String(fd.get("history") || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      };
      const existingIdx = state.volunteers.findIndex(
        (v) => v.code.toLowerCase() === code.toLowerCase()
      );
      if (existingIdx >= 0) state.volunteers[existingIdx] = vol;
      else state.volunteers.push(vol);
      e.target.reset();
      refreshAll();
      showToast("Voluntar salvat!");
    });

    document.getElementById("exportEnrollmentsCsvBtn")?.addEventListener("click", exportEnrollmentsCsv);

    document.getElementById("backupJsonBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `Orizont_Pascani_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    });

    document.getElementById("restoreJsonInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(String(ev.target.result));
          state = {
            ...structuredClone(DEFAULT_STATE),
            ...parsed,
            visibleTables: { ...DEFAULT_STATE.visibleTables, ...(parsed.visibleTables || {}) },
            siteTexts: { ...DEFAULT_STATE.siteTexts, ...(parsed.siteTexts || {}) }
          };
          refreshAll();
          showToast("Backup restaurat cu succes!");
        } catch {
          showToast("Fișier JSON invalid.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetAllDataBtn")?.addEventListener("click", () => {
      if (!confirm("Resetezi toate datele la starea inițială?")) return;
      state = structuredClone(DEFAULT_STATE);
      state.adminLoggedIn = true;
      refreshAll();
      showToast("Date resetate.");
    });

    document.getElementById("backToTopBtn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
      const bar = document.getElementById("readingProgress");
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
    });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPwaPrompt = e;
      document.getElementById("installPwaBtn")?.classList.remove("hidden");
    });

    document.getElementById("installPwaBtn")?.addEventListener("click", async () => {
      if (!deferredPwaPrompt) return;
      deferredPwaPrompt.prompt();
      deferredPwaPrompt = null;
      document.getElementById("installPwaBtn")?.classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("yearSpan");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    applyThemeAndA11y();
    initScrollReveal();
    bindEvents();
    refreshAll();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  });
})();
