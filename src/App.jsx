import { useState } from "react";
import "./App.css";
import Temat from "./TematFiszek";

function App() {

  const [liczbaTematów, setLiczbaQuizow] = useState(12);
  const [liczbaPytan, setLiczbaPytan] = useState(50);
  const [procentZrobionych, setProcentZrobionych] = useState(50);

return (
  
  <body>
    <div className="StatContainer">
      <section id="lQuizow">Liczba tematów: <span>{liczbaTematów}</span></section>
      <section id="lPytan">Liczba pytań: <span>{liczbaPytan}</span></section>
      <section id="pZrobionych">Wykonano w:<span>{procentZrobionych}%</span></section>
    </div>
    <h1>Dodaj nowy temat:</h1>
    <div className="inputMenu">
      <input type="text" name="temat" id="temat" placeholder="Temat (NIE DOTYKAĆ)" />
      <select>
        <option>Matematyka</option>
        <option>Polski</option>
        <option>Historia</option>
        <option>Zawodowe</option>
        <option>Angielski</option>
      </select>
      <button>Zapisz</button>
    </div>
    <div className="tematyMenu">
      <Temat />
    </div>
  </body>
)
}

export default App;
