import { cpSync } from "node:fs";

// Keep the same relative links between the five HTML pages and the React page.
const files = ["index.html", "pages", "assets", "css", "js"];

for (const file of files) {
  cpSync("../" + file, "dist/" + file, { recursive: true });
}
