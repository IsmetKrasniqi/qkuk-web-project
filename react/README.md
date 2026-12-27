# Klinikat in React

This page recreates [Klinikat](../pages/klinikat.html) for the QKUK student project. It uses the team's four photos and styles, with Bootstrap 5.3.8 CSS for the form, cards, buttons and container. The original five pages still run independently.

## Run both versions

Use the full repository so that the page can load the shared CSS and photos. From the repository root, run the following commands with Node.js 24 and npm.

```sh
cd react
npm ci
npm run dev
```

Open the local URL printed by Vite. Keep the same host and port when switching between these paths.

| Path | Page |
| --- | --- |
| `/` | Ballina and navigation to the other four pages |
| `/pages/klinikat.html` | Original Klinikat |
| `/react/` | React Klinikat |

To test the production build, run `npm run build` and then `npm run preview` inside `react/`. The build puts the React page under `dist/react/` and copies the other pages into `dist/` so the navigation works in both modes. Use the preview server to load the JavaScript modules. The contact FAQ loads jQuery 3.7.1 from the team's CDN.

## How search works

- `App.jsx` stores the search text in one `useState` value. The input calls `setKerkimi` on every change.
- `trim()` and `toLowerCase()` normalize the comparison. Searching for `PeDI` matches both **Pediatri** and **Ortopedi**.
- `filter()` selects the matches. One `map()` lists their names and another renders each `ClinicCard` using the clinic ID as its key.
- `ClinicCard.jsx` receives the name, description and photo as props. Each card opens the doctors page, where the visitor selects a clinic.
- **Pastro** clears the text and returns focus to the search field. No request is sent to a server.

The [test report](../TESTIMI.md) includes reproduction steps and viewport sizes.
