const forma = document.getElementById("formaTerminit");
const emriInput = document.getElementById("emri");
const emailInput = document.getElementById("email");
const klinikaSelect = document.getElementById("klinika");
const dataInput = document.getElementById("data");
const oraSelect = document.getElementById("ora");
const btnSubmit = document.getElementById("btnSubmit");
const rezultati = document.getElementById("rezultatiTerminit");

const gabimEmri = document.getElementById("gabimEmri");
const gabimEmail = document.getElementById("gabimEmail");
const gabimKlinika = document.getElementById("gabimKlinika");
const gabimData = document.getElementById("gabimData");
const gabimOra = document.getElementById("gabimOra");

forma.noValidate = true;

function dataKaKaluar(vlera) {
  const sot = new Date();
  sot.setHours(0, 0, 0, 0);
  const zgjedhur = new Date(vlera + "T00:00:00");
  return zgjedhur < sot;
}

function pastroGabimet() {
  gabimEmri.textContent = "";
  gabimEmail.textContent = "";
  gabimKlinika.textContent = "";
  gabimData.textContent = "";
  gabimOra.textContent = "";
}

function pastroRezultatin() {
  rezultati.textContent = "";
}

function shfaqGabim(elementiGabimit, fusha, mesazhi) {
  elementiGabimit.textContent = mesazhi;
  fusha.focus();
}

function trajtoDergimin(event) {
  event.preventDefault();
  pastroGabimet();
  pastroRezultatin();

  const emri = emriInput.value.trim();
  const email = emailInput.value.trim();
  const klinika = klinikaSelect.value;
  const data = dataInput.value;
  const ora = oraSelect.value;

  if (emri === "") {
    shfaqGabim(gabimEmri, emriInput, "Shkruaj një emër shembull.");
    return;
  }

  if (email === "" || emailInput.validity.typeMismatch) {
    shfaqGabim(
      gabimEmail,
      emailInput,
      "Kontrollo adresën e emailit. Shembull: test@example.com."
    );
    return;
  }

  if (klinika === "") {
    shfaqGabim(gabimKlinika, klinikaSelect, "Zgjidh një klinikë nga lista.");
    return;
  }

  if (data === "" || dataKaKaluar(data)) {
    shfaqGabim(gabimData, dataInput, "Zgjidh sot ose një datë të ardhshme.");
    return;
  }

  if (ora === "") {
    shfaqGabim(gabimOra, oraSelect, "Zgjidh një orë nga lista.");
    return;
  }

  rezultati.textContent =
    "Klinika: " +
    klinika +
    " | Data: " +
    data +
    " | Ora: " +
    ora +
    ". Simulim i suksesshëm. Nuk u rezervua termin real.";

  btnSubmit.disabled = true;
  btnSubmit.textContent = "U provua!";
  setTimeout(function () {
    btnSubmit.disabled = false;
    btnSubmit.textContent = "Provo rezervimin";
  }, 2000);
}

forma.addEventListener("submit", trajtoDergimin);

forma.addEventListener("reset", function () {
  pastroGabimet();
  pastroRezultatin();
});

forma.addEventListener("input", function () {
  pastroRezultatin();
});
forma.addEventListener("change", function () {
  pastroRezultatin();
});