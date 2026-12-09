// Alo Virunurm, 2026

const vorm = document.forms["küsimused"];
const nupp = document.getElementById("nupp-vastus");
const hoiatustekst = document.getElementById("vasta-kõigile");
const tulemustekst = document.getElementById("tulemus");

// Suuna vastuste põhjal tulemuslehele või kuva viigimurdja küsimus.
function arvutaTulemus() {
    const väärtused = new FormData(vorm);
    var vastused = {A: 0, B: 0, C: 0, D: 0, E: 0}; // loendus, mitu korda igat vastust leidub
    for (const [_, väärtus] of väärtused) {
        vastused[väärtus] += 1;    // Iga küsimuse kohta liida vastusele loenduses ühe.
    }
    

    // Leia võitja või viigi korral kõik võitjad.
    var võitjad = [];
    var suurim = -1;
    for (const [k, v] of Object.entries(vastused))
    if (v > suurim) {
        suurim = v;
        võitjad = [k];
    } else if (v == suurim) {
        võitjad.push(k);
    }

    if (võitjad.length == 1) {
        // Üks võitja, suuna tulemuse lehele.
        const url = window.location.href;
        const seen = {A: "puravik", B: "karbseseen", C: "kukeseen", D: "tryhvel", E: "sampinjon"}[võitjad[0]];
        const uusUrl = url.substring(0, url.lastIndexOf("quiz.html")) + "tulemus-" + seen + ".html";
        window.location.replace(uusUrl);
    } else {
        // Viik, kuva viigimurdja küsimus.
        for (const e of document.getElementsByClassName("tavaküsimus")) {
            e.hidden = true;
        }
        document.getElementById("q9").hidden = false;
        document.getElementById("q9-A").required = true;
        for (const q of võitjad) {
            document.getElementById("q9-" + q).hidden = false;
            document.getElementById("q9-tekst-" + q).hidden = false;
            document.getElementById("q9-br-" + q).hidden = false;
        }
    }
    
}


// Kas kõigile küsimustele on vastatud?
// Töötle vastuseid või kuva tekst.
function kontrolli() {
    if (vorm.checkValidity()) {
        hoiatustekst.hidden = true;
        arvutaTulemus();
    } else {
        hoiatustekst.hidden = false;
    }
}

nupp.onclick = kontrolli;