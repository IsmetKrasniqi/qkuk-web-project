const klinikat = [
  {
    id: 1,
    emri: "Kardiologji",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Kardiologjisë.",
    imazhi: "kardiologji.jpeg"
  },
  {
    id: 2,
    emri: "Pediatri",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Pediatrisë.",
    imazhi: "pediatri.jpeg"
  },
  {
    id: 3,
    emri: "Neurologji",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Neurologjisë.",
    imazhi: "neurologji.jpeg"
  },
  {
    id: 4,
    emri: "Ortopedi",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Ortopedisë.",
    imazhi: "ortopedi.jpeg"
  }
];

const fushaKerkimit = document.getElementById("kerko-kliniken");
const butoniPastro = document.getElementById("butoni-pastro");
const listaKlinikave = document.getElementById("lista-klinikave");
const numriRezultateve = document.getElementById("numri-rezultateve");
const emratRezultateve = document.getElementById("emrat-rezultateve");

function filtroKlinikat(teksti) {
  const kerkimi = teksti.trim().toLowerCase();
  return klinikat.filter(function(klinika) {
    return klinika.emri.toLowerCase().includes(kerkimi);
  });
}

function merrEmrat(rezultatet) {
  return rezultatet.map(function(klinika) {
    return klinika.emri;
  });
}

function shfaqKlinikat(rezultatet) {
  listaKlinikave.textContent = "";
  numriRezultateve.textContent = "Rezultate të gjetura: " + rezultatet.length;

  if (rezultatet.length === 0) {
    emratRezultateve.textContent = "";
    const mesazhi = document.createElement("p");
    mesazhi.className = "pa-rezultate";
    mesazhi.textContent = "Nuk u gjet asnjë klinikë";
    listaKlinikave.appendChild(mesazhi);
    return;
  }

  const emrat = merrEmrat(rezultatet);
  emratRezultateve.textContent = "Klinikat: " + emrat.join(", ");

  for (let i = 0; i < rezultatet.length; i++) {
    const klinika = rezultatet[i];

    const kartela = document.createElement("article");
    kartela.className = "card kartela-klinike";

    const foto = document.createElement("img");
    foto.className = "foto-klinike";
    foto.src = "../assets/images/" + klinika.imazhi;
    foto.alt = "Pamje ilustruese për klinikën " + klinika.emri;

    const titulli = document.createElement("h3");
    titulli.textContent = klinika.emri;

    const pershkrimi = document.createElement("p");
    pershkrimi.textContent = klinika.pershkrimi;

    const lidhja = document.createElement("a");
    lidhja.href = "mjeket.html";
    lidhja.className = "btn";
    lidhja.textContent = "Shiko mjekët";

    kartela.appendChild(foto);
    kartela.appendChild(titulli);
    kartela.appendChild(pershkrimi);
    kartela.appendChild(lidhja);
    listaKlinikave.appendChild(kartela);
  }
}

function perditesoKlinikat() {
  const rezultatet = filtroKlinikat(fushaKerkimit.value);
  shfaqKlinikat(rezultatet);
}

function pastroKerkimin() {
  fushaKerkimit.value = "";
  perditesoKlinikat();
  fushaKerkimit.focus();
}

fushaKerkimit.addEventListener("input", perditesoKlinikat);
butoniPastro.addEventListener("click", pastroKerkimin);
perditesoKlinikat();