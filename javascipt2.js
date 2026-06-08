let susenky = 0;
let silaKliknuti = 1;

let btnSusenka = document.getElementById("btn-susenka");
let textSkore = document.getElementById("skore");
let sekceObchod = document.getElementById("sekce-obchod");

function aktualizujHru() {
    textSkore.textContent = susenky;
    document.title = "Cookie Clicker 🍪";

    if (susenky >= 10) {
        sekceObchod.style.display = "block";
    }
}

btnSusenka.addEventListener("click", function() {
    susenky += silaKliknuti;
    aktualizujHru();
});

let btnBabicka = document.getElementById("btn-babicka");
let cenaBabicka = 10;

btnBabicka.addEventListener("click", function() {
    if (susenky >= cenaBabicka) {
        susenky -= cenaBabicka;
        silaKliknuti++;
        cenaBabicka += 10;
        btnBabicka.textContent = `Najmout Babičku (Cena: ${cenaBabicka} sušenek)`;
        aktualizujHru();
    } else {
        alert("Nedostatek prostředků!");
    }
});

let btnTovarna = document.getElementById("btn-tovarna");
let cenaTovarna = 50;

btnTovarna.addEventListener("click", function() {
    if (susenky >= cenaTovarna) {
        susenky -= cenaTovarna;
        cenaTovarna += 50;
        btnTovarna.textContent = `Koupit Továrnu (Cena: ${cenaTovarna})`;
        aktualizujHru();
        
        setInterval(function() {
            susenky++;
            aktualizujHru();
        }, 1000);
    } else {
        alert("Nedostatek prostředků!");
    }
});

let btnRisk = document.getElementById("btn-risk");
let cenaRisk = 200;

btnRisk.addEventListener("click", function() {
    if (susenky >= cenaRisk) {
        susenky -= cenaRisk; 
        
        if (Math.random() < 0.5) {
            susenky += 100;
            alert("Výhra! Zlatá sušenka ti přinesla 100 sušenek!");
        } else {
            susenky -= 50;
            if (susenky < 0) {
                susenky = 0;
            }
            alert("Smůla! Spálil jsi těsto a ztratil 50 sušenek.");
        }
        
        aktualizujHru();
    } else {
        alert("Nedostatek prostředků!");
    }
});