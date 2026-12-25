const formaKontaktit = document.getElementById("formaKontaktit");
const emailKontakti = document.getElementById("emailKontakti");
const temaInput = document.getElementById("tema");
const mesazhiInput = document.getElementById("mesazhi");
const rezultatiKontaktit = document.getElementById("rezultatiKontaktit");

const gabimEmailKontakti = document.getElementById("gabimEmailKontakti");
const gabimTema = document.getElementById("gabimTema");
const gabimMesazhi = document.getElementById("gabimMesazhi");

formaKontaktit.noValidate = true;

function pastroGabimetKontaktit() {
  gabimEmailKontakti.textContent = "";
  gabimTema.textContent = "";
  gabimMesazhi.textContent = "";
}

function shfaqGabimKontaktit(elementiGabimit, fusha, mesazhi) {
  elementiGabimit.textContent = mesazhi;
  fusha.focus();
}

formaKontaktit.addEventListener("submit", function (event) {
  event.preventDefault();
  pastroGabimetKontaktit();
  rezultatiKontaktit.textContent = "";

  const email = emailKontakti.value.trim();
  const tema = temaInput.value.trim();
  const mesazhi = mesazhiInput.value.trim();

  if (email === "" || emailKontakti.validity.typeMismatch) {
    shfaqGabimKontaktit(
      gabimEmailKontakti,
      emailKontakti,
      "Kontrollo adresën e emailit. Shembull: test@example.com."
    );
    return;
  }

  if (tema === "") {
    shfaqGabimKontaktit(gabimTema, temaInput, "Shkruaj një temë shembull.");
    return;
  }

  if (mesazhi === "") {
    shfaqGabimKontaktit(gabimMesazhi, mesazhiInput, "Shkruaj një mesazh shembull.");
    return;
  }

  rezultatiKontaktit.textContent = "Formulari është i vlefshëm. Mesazhi nuk u dërgua.";
});

formaKontaktit.addEventListener("reset", function () {
  pastroGabimetKontaktit();
  rezultatiKontaktit.textContent = "";
});

formaKontaktit.addEventListener("input", function () {
  rezultatiKontaktit.textContent = "";
});

if (window.jQuery) {
  $("#pergjigjja1").hide();
  $("#pergjigjja2").hide();

  $("#pyetja1").on("click", function () {
    $("#pergjigjja1").slideToggle();
  });

  $("#pyetja2").on("click", function () {
    $("#pergjigjja2").slideToggle();
  });
}