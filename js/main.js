const butoni = document.getElementById("udhezimeBtn");
const lista = document.getElementById("udhezime");

if (butoni && lista) {
  function ndryshoUdhezimet() {
    lista.hidden = !lista.hidden;

    if (lista.hidden) {
      butoni.textContent = "Shfaq udhëzimet";
      butoni.setAttribute("aria-expanded", "false");
    } else {
      butoni.textContent = "Fshih udhëzimet";
      butoni.setAttribute("aria-expanded", "true");
    }
  }

  butoni.addEventListener("click", ndryshoUdhezimet);
}