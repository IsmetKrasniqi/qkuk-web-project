const mjeket = [
  {
    id: 1,
    emri: "Dr. Arben Berisha",
    klinika: "Kardiologji",
    dita: "E hënë",
    orari: "09:00"
  },
  {
    id: 2,
    emri: "Dr. Lindita Gashi",
    klinika: "Kardiologji",
    dita: "E mërkurë",
    orari: "11:00"
  },
  {
    id: 3,
    emri: "Dr. Besnik Kelmendi",
    klinika: "Pediatri",
    dita: "E hënë",
    orari: "10:00"
  },
  {
    id: 4,
    emri: "Dr. Ardita Hoxha",
    klinika: "Pediatri",
    dita: "E premte",
    orari: "09:00"
  },
  {
    id: 5,
    emri: "Dr. Driton Morina",
    klinika: "Neurologji",
    dita: "E martë",
    orari: "11:00"
  },
  {
    id: 6,
    emri: "Dr. Valbona Shala",
    klinika: "Ortopedi",
    dita: "E hënë",
    orari: "10:00"
  }
];

const filtriKlinikes = document.getElementById("filtri-klinikes");
const listaMjekeve = document.getElementById("lista-mjekeve");
const numriMjekeve = document.getElementById("numri-mjekeve");
const numriTeHenen = document.getElementById("numri-te-henen");

function filtroMjeket(klinikaZgjedhur) {
  if (klinikaZgjedhur === "") {
    return mjeket;
  }

  return mjeket.filter(function(mjeku) {
    return mjeku.klinika === klinikaZgjedhur;
  });
}

function numeroTeHenen(listaFiltruar) {
  return listaFiltruar.reduce(function(total, mjeku) {
    if (mjeku.dita === "E hënë") {
      return total + 1;
    }
    return total;
  }, 0);
}

function shfaqMjeket(listaFiltruar) {
  listaMjekeve.textContent = "";

  numriMjekeve.textContent = "Mjekë të shfaqur: " + listaFiltruar.length;
  numriTeHenen.textContent = "Orare të hënën: " + numeroTeHenen(listaFiltruar);

  if (listaFiltruar.length === 0) {
    const rreshti = document.createElement("tr");
    const qeliza = document.createElement("td");
    qeliza.colSpan = 4;
    qeliza.textContent = "Nuk u gjet asnjë mjek për këtë klinikë.";
    rreshti.appendChild(qeliza);
    listaMjekeve.appendChild(rreshti);
    return;
  }

  for (let i = 0; i < listaFiltruar.length; i++) {
    const mjeku = listaFiltruar[i];
    const rreshti = document.createElement("tr");

    const emriTd = document.createElement("td");
    emriTd.textContent = mjeku.emri;

    const klinikaTd = document.createElement("td");
    klinikaTd.textContent = mjeku.klinika;

    const ditaTd = document.createElement("td");
    ditaTd.textContent = mjeku.dita;

    const orariTd = document.createElement("td");
    orariTd.textContent = mjeku.orari;

    rreshti.appendChild(emriTd);
    rreshti.appendChild(klinikaTd);
    rreshti.appendChild(ditaTd);
    rreshti.appendChild(orariTd);
    listaMjekeve.appendChild(rreshti);
  }
}

function perditesoPamjen() {
  const klinikaZgjedhur = filtriKlinikes.value;
  const listaFiltruar = filtroMjeket(klinikaZgjedhur);
  shfaqMjeket(listaFiltruar);
}

filtriKlinikes.addEventListener("change", perditesoPamjen);
perditesoPamjen();
