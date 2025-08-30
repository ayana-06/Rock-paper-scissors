const choices = ["rock", "paper", "scissor"];
const p = document.getElementById("player");
const c = document.getElementById("computer");
const r = document.getElementById("result");
const psd = document.getElementById("psd");
const csd = document.getElementById("csd");
let ps = 0;
let cs = 0;
function pg(pc) {

    const cc = choices[Math.floor(Math.random() * 3)];
    let res = "";

    if (pc === cc) {
        res = "IT'S A TIE!";
    }
    else {
        switch (pc) {
            case "rock":
                res = (cc === "scissor") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                res = (cc === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissor":
                res = (cc === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }
    p.textContent = `PLAYER: ${pc}`;
    c.textContent = `COMPUTER: ${cc}`;
    r.textContent = res;

    r.classList.remove("greenText", "redText");
    switch (res) {
        case "YOU WIN!":
            r.classList.add("greenText");
            ps++;
            psd.textContent = ps;
            break;
        case "YOU LOSE!":
            r.classList.add("redText");
            cs++;
            csd.textContent = cs;
            break;
    }


}