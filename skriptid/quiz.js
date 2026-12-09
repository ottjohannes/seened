// const a = document.getElementById("a");
// const b = document.getElementById("b");
// const result = document.getElementById("result");
// 
// 
// function updateResult() {
//     const aValue = a.valueAsNumber;
//     const bValue = b.valueAsNumber;
//     result.value = aValue + bValue;
// }

const vorm = document.forms["küsimused"];
const nupp = document.getElementById("nupp-vastus");
const hoiatustekst = document.getElementById("vasta-kõigile");
const tulemustekst = document.getElementById("tulemus");

function arvutaTulemus() {
    const väärtused = new FormData(vorm);
    var vastused = {A: 0, B: 0, C: 0, D: 0, E: 0};
    for (const väärtus of väärtused) {
        vastused[väärtus[1]] += 1;
    }
    
    var viigis = [];
    var suurim = -1;
    for (const [k, v] of Object.entries(vastused))
    if (v > suurim) {
        suurim = v;
        viigis = [k];
    } else if (v == suurim) {
        viigis.push(k);
    }

    if (viigis.length == 1) {
        const url = window.location.href;
        const uusSeen = {A: "puravik", B: "karbseseen", C: "kukeseen", D: "tryhvel", E: "sampinjon"}[viigis[0]];
        const uusUrl = url.substring(0, url.lastIndexOf("quiz.html")) + "tulemus-" + uusSeen + ".html";
        window.location.replace(uusUrl);
    } else {
        for (const e of document.getElementsByClassName("tavaküsimus")) {
            e.hidden = true;
        }
        document.getElementById("q9").hidden = false;
        document.getElementById("q9-A").required = true;
        for (const q of viigis) {
            document.getElementById("q9-" + q).hidden = false;
            document.getElementById("q9-tekst-" + q).hidden = false;
            document.getElementById("q9-br-" + q).hidden = false;
        }
    }
    
}

function kontrolli() {
    if (vorm.checkValidity()) {
        hoiatustekst.hidden = true;
        arvutaTulemus();
    } else {
        hoiatustekst.hidden = false;
    }
}

nupp.onclick = kontrolli;