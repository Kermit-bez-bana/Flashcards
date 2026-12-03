import { useState } from "react";
import "./TematFiszek.css";


export default function Temat(){
    const [liczbaPytan, setLiczbaPytan] = useState(0);
    const [procentWykonania, setProcent] = useState(0);
    return(
        <div className="tematContaniner">
            <h2>Temat</h2> 
            <p>Liczba pytań: {liczbaPytan} </p>
            <p>Wykonano: {liczbaPytan}% </p>
            <div id="buttonCoitnaienr">
                <button id="plus">+</button>
                <button id="x">x</button>
            </div>
        </div>
    )
}
