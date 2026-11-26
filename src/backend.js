// "tematy": {id1: {Temat}, id2: {Temat}, {}}
// Temat:
//  id (string),
//  nazwa (string),
//  kategoria (string),
//  fiszki (lista[{Fiszka}, {}])
// Fiszka:
//  id (string), 
//  idTematu (string),
//  pytanie (string),
//  odpowiedz (string),
//  zriobione (bool),
//  iloscPoprawnychOdp (int),
//  iloscBlednychOdp (int)


function random(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


if (localStorage.getItem("tematy") == null) {
    localStorage.setItem("tematy", "{}");
}
    

function __get_tematy() {
    return JSON.parse(localStorage.getItem("tematy"))
}

function __set_tematy(dane) {
    localStorage.setItem("tematy", JSON.stringify(dane))
}


// Statystyki:

export function obliczStatystyki() {
    const tematy = __get_tematy();

    let sumaPytan = 0;
    let sumaProcentowWykonania = 0;
    for (let idTematu of Object.keys(tematy)) {
        sumaPytan += Object.entries(tematy[idTematu].fiszki);
        sumaProcentowWykonania += obliczProcentWykonaniaTematu(idTematu);
    }

    const procentWykonaniaWszystkichTematow = Math.round(sumaProcentowWykonania / Object.entries(tematy).length)

    return {
        liczbaTematow: Object.entries(tematy).length,
        liczbaPytan: sumaPytan,
        procentWykonania: procentWykonaniaWszystkichTematow,
    }
}


// Zarządzanie tematami:

function __lista_fiszek_tematu(idTematu) {
    const daneFiszek = __get_tematy()[idTematu].fiszki;
    let listaFiszek = [];

    for (let idFiszki in daneFiszek) {
        if (daneFiszek.hasOwnProperty(idFiszki)) {
            listaFiszek.push(daneFiszek[idFiszki]);
        }
    }

    return listaFiszek;
}

export function utworzTemat(nazwa, kategoria) {
    const id = crypto.randomUUID();
    
    const temat = {
        id: id,
        nazwa: nazwa,
        kategoria: kategoria,
        fiszki: {}
    };

    let daneTematow = __get_tematy();
    daneTematow[id] = temat;

    __set_tematy(daneTematow);
    console.log(`Utworzono temaet: ${nazwa} (${id})`)
}

export function usunTemat(idTematu) {
    let daneTematow = __get_tematy();
    delete daneTematow[idTematu]
    __set_tematy(daneTematow);
    console.log(`Usunięto temat: ${idTematu}`)
}

export function obliczProcentWykonaniaTematu(idTematu) {
    let wykonane = 0;
    let niewykonane = 0;

    for (let fiszka of __lista_fiszek_tematu(idTematu)) {
        if (fiszka.zrobione) {
            wykonane += 1;
        } else {
            niewykonane += 1;
        }
    }

    const procent = wykonane / (wykonane + niewykonane);
    return Math.round(procent);
}


// Zarządzanie fiszkami:

export function utworzFiszke(idTematu, pytanie, odpowiedz) {
    const tematy = __get_tematy();
    const temat = tematy[idTematu];
    
    const id = crypto.randomUUID();
    const fiszka = {
        id: id,
        idTematu: idTematu,
        pytanie: pytanie,
        odpowiedz: odpowiedz,
        zrobione: false,
        iloscPoprawnychOdp: 0,
        iloscBlednychOdp: 0
    }

    temat.fiszki[id] = fiszka;
    tematy[idTematu] = temat;
    __set_tematy(tematy);
    console.log(`Utworzono fiszkę ${pytanie} (${id}) w temacie (${idTematu})`);
}

export function usunFiszke(idTematu, idFiszki) {
    const tematy = __get_tematy();
    delete tematy[idTematu].fiszki[idFiszki];
    __set_tematy(tematy);
    console.log(`Usunięto fiszkę ${idFiszki} z tematu ${idTematu}`);
}

export function zarejstrujOdpowiedzNaFiszke(idTematu, idFiszki, czyPoprawnaOdpowiedz) {
    const tematy = __get_tematy();
    const temat = tematy[idTematu];

    if (czyPoprawnaOdpowiedz) {
        temat.fiszki[idFiszki].iloscPoprawnychOdp += 1;
        temat.fiszki[idFiszki].zrbione = true;
    } else {
        temat.fiszki[idFiszki].iloscBlednychOdp += 1;
    }

    tematy[idTematu] = temat;
    __set_tematy(tematy);
    console.log(`Zarejestrowano odpowiedź na fiszkę ${idFiszki} (poprawna? = ${czyPoprawnaOdpowiedz})`)
}      

export function losowaListaFiszekNaTemat(idTematu) {
    let listaFiszek = __lista_fiszek_tematu(idTematu);

    for (let i = 0; i < listaFiszek.length; i++) {
        for (let j = 0; j < listaFiszek.length; j++) {
            const randomPos = random(0, listaFiszek.length - 1);
            const temp = listaFiszek[randomPos];
            listaFiszek[random] = listaFiszek[j];
            listaFiszek[j] = temp;
        }
    }  
}




