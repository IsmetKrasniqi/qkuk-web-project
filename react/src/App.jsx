import { useState } from "react";
import Header from "./components/Header.jsx";
import ClinicCard from "./components/ClinicCard.jsx";
import kardiologji from "../../assets/images/kardiologji.jpeg";
import pediatri from "../../assets/images/pediatri.jpeg";
import neurologji from "../../assets/images/neurologji.jpeg";
import ortopedi from "../../assets/images/ortopedi.jpeg";

const klinikat = [
  {
    id: 1,
    emri: "Kardiologji",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Kardiologjisë.",
    imazhi: kardiologji
  },
  {
    id: 2,
    emri: "Pediatri",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Pediatrisë.",
    imazhi: pediatri
  },
  {
    id: 3,
    emri: "Neurologji",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Neurologjisë.",
    imazhi: neurologji
  },
  {
    id: 4,
    emri: "Ortopedi",
    pershkrimi: "Shiko ekipin dhe oraret shembull të Ortopedisë.",
    imazhi: ortopedi
  }
];

function App() {
  const [kerkimi, setKerkimi] = useState("");

  function ndryshoKerkimin(event) {
    setKerkimi(event.target.value);
  }

  function pastroKerkimin() {
    setKerkimi("");
    document.getElementById("kerko-kliniken").focus();
  }

  const teksti = kerkimi.trim().toLowerCase();
  const rezultatet = klinikat.filter(function(klinika) {
    return klinika.emri.toLowerCase().includes(teksti);
  });

  const emrat = rezultatet.map(function(klinika) {
    return klinika.emri;
  });

  return (
    <>
      <Header />
      <main className="container faqja-klinikat">
        <section>
          <h1>Klinikat</h1>
          <p>Shfleto dhe kërko klinikat shembull. Ky është një projekt studentor me të dhëna demonstruese, vetëm për orientim dhe pa këshilla mjekësore.</p>
        </section>

        <section className="kerkim-klinikat" aria-labelledby="titulli-kerkimit">
          <h2 id="titulli-kerkimit">Kërko një klinikë</h2>
          <div className="kerkim-rreshti">
            <label htmlFor="kerko-kliniken">Emri i klinikës</label>
            <input
              className="form-control"
              type="text"
              id="kerko-kliniken"
              placeholder="p.sh. pediat ose kard"
              value={kerkimi}
              onChange={ndryshoKerkimin}
            />
            <button type="button" id="butoni-pastro" className="btn" onClick={pastroKerkimin}>
              Pastro
            </button>
          </div>
          <p id="numri-rezultateve" aria-live="polite">Rezultate të gjetura: {rezultatet.length}</p>
          <p id="emrat-rezultateve" aria-live="polite">
            {emrat.length > 0 && "Klinikat: " + emrat.join(", ")}
          </p>
        </section>

        <section aria-labelledby="titulli-listes">
          <h2 id="titulli-listes">Lista e klinikave</h2>
          <div id="lista-klinikave" className="grid">
            {rezultatet.length === 0 && <p className="pa-rezultate">Nuk u gjet asnjë klinikë</p>}
            {rezultatet.map(function(klinika) {
              return (
                <ClinicCard
                  key={klinika.id}
                  emri={klinika.emri}
                  imazhi={klinika.imazhi}
                  pershkrimi={klinika.pershkrimi}
                />
              );
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>QKUK – Projekt studentor – të dhëna demonstruese.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
