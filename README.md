# QKUK – Qendra Klinike Universitare e Kosovës

Ky projekt është zhvilluar në kuadër të lëndës **Programimi në Ueb nga Ana e Klientit** (FIEK, Universiteti i Prishtinës). Qëllimi i ueb-aplikacionit është të ofrojë një platformë moderne, responsive dhe të lehtë për përdorim për pacientët e spitalit kryesor publik në Kosovë, duke prezantuar klinikat, stafin mjekësor dhe mundësinë e rezervimit të termineve.

## 👨‍🏫 Mësimdhënësit / Mentorët
* **Prof. Ass. Dr. Dhuratë Hyseni**
* **Ass. MSc. Ariana Kadriu**

## 👥 Ekipi dhe Rolet
| Emri & Mbiemri | Roli në Ekip | GitHub |
| :--- | :--- | :--- |
| Ismet Krasniqi | **Team Lead** – Ballina, Stilet Globale, GitHub & PR Reviews | [@IsmetKrasniqi](https://github.com/IsmetKrasniqi) |
| Erdi Rexha | Klinikat, Mjekët & JavaScript Modern  | [@erdirexha1](https://github.com/erdirexha1) |
| Melos Kabashi | Format e Termineve, Kontakti, Validimi & jQuery | [@meloskabashi-hud](https://github.com/meloskabashi-hub) |
| Albios Beqiraj | Responsiviteti, Testimi & Projekti me React + UI Library | [@albiosbeqiraj-cmd](https://github.com/albiosbeqiraj-cmd) |

## 📋 Menaxhimi i Projektit
* **Kanban Board:** (https://github.com/users/IsmetKrasniqi/projects/3/views/1)
* **Workflow:** `To Do` → `In Progress` → `Review` → `Done`
* **Rregulli i punës:** Asnjë kod nuk bashkohet (merge) direkt në branch-in `main`. Çdo anëtar punon në branch të veçantë dhe hap një **Pull Request** i cili aprovohet nga Team Lead-i.

## 🛠️ Teknologjitë e Përdorura
* **HTML5** – Strukturë semantike, SEO, forma dhe tabela të aksesueshme.
* **CSS3** – Flexbox, Grid, variabla, animacione (`@keyframes`), pseudo-klasa dhe dizajn responsiv (desktop, tablet, mobile).
* **JavaScript (ES6+) & jQuery** – Manipulimi i DOM-it, validimi i formave, datat, stringjet, `map`/`filter`/`reduce`, `setTimeout`.
* **React + UI Library** – Projekt i veçantë brenda dosjes `react-qkuk/` ku është replikuar njëra nga faqet kryesore me komponentë, `props` dhe `state`.

## 📁 Struktura e Projektit
```text
fiek-ueb-qkuk-2026/
├── index.html          # Faqja kryesore (Ballina)
├── pages/
│   ├── klinikat.html   # Lista dhe filtrimi i klinikave
│   ├── mjeket.html     # Ekipi mjekësor dhe oraret
│   ├── terminet.html   # Rezervimi i terminit
│   └── kontakti.html   # Kontakti dhe emergjenca
├── css/                # Stilet globale dhe responsive
├── js/                 # Funksionalitetet dinamike dhe validimet
├── assets/img/         # Imazhet e projektit
├── react-qkuk/         # Replikimi i një faqeje me React + UI Library
└── README.md
