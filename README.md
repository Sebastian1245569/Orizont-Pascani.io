# Orizont Pașcani — codul site-ului

Dezarhivează fișierul ZIP, apoi deschide folderul `orizont-pascani` în VS Code cu **File → Open Folder**.

Site-ul folosește HTML, CSS și JavaScript, fără compilare. Poți deschide `index.html` în browser sau îl poți porni cu extensia Live Server din VS Code. Ai nevoie de internet pentru a încărca fonturile și biblioteca Google Drive.

## Fișiere

- `index.html` — paginile și ferestrele site-ului, inclusiv biblioteca foto și integrarea Google Drive.
- `styles.css` — culori, dimensiuni, aspect și adaptare pentru mobil.
- `app.js` — calendar, formulare, galerie și interacțiuni.
- `firebase-config.js` — configurarea opțională a Firebase pentru funcțiile deja existente și setarea locală de test.

## Google Drive

În `index.html`, secțiunea `drive-gallery` conține atât linkul către folderul existent, cât și adresa folosită pentru afișarea lui în site. În `app.js`, cadrul se încarcă atunci când vizitatorul deschide **Biblioteca Foto**. Pozele rămân în Google Drive: arhiva conține integrarea, nu o copie a pozelor și nici acces la contul Google.

Pentru a adăuga poze în secțiunea Drive, încarcă-le în folder din Google Drive. Formularul de încărcare din site este separat și nu încarcă fișiere în Drive. Dacă folosești alt folder, actualizează atât adresa din link, cât și adresa `data-src` a cadrului și verifică permisiunile de vizualizare ale folderului.

## Administrator și date

Arhiva nu conține parole sau chei private. Pentru panoul demonstrativ local, poți alege o parolă de test la `ORIZONT_DEMO_ADMIN_PASSWORD` în `firebase-config.js`; aceasta rulează exclusiv în browser și nu oferă autentificare reală. Nu folosi o parolă reală sau reutilizată acolo. Configurarea Firebase rămâne opțională și nu este necesară pentru vizualizarea folderului public Drive. .
