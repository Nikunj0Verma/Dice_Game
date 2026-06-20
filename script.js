const dice = document.querySelector(".dice");
const roll_dice = document.querySelector(".roll-dice");
const player2 = document.querySelector(".player-two");
const player1 = document.querySelector(".player-one");
const box_two = document.querySelector(".box_2");
const box_one = document.querySelector(".box_1");
const hold = document.querySelector(".hold");
const new_game = document.querySelector(".new-game");
const body = document.querySelector("body");
const score1 = document.querySelector(".score1");
const score2 = document.querySelector(".score2");
const first = document.querySelector(".first");
const second = document.querySelector(".second");

let currentscore = 0;
let activeplayer = 1;

new_game.addEventListener("click", () => {
    dice.style.visibility = "hidden";
    player1.classList.add("player_active")
    player2.classList.remove("player_active")
    box_one.classList.remove("opacity");
    box_two.classList.add("opacity");
    first.classList.add("bold");
    second.classList.remove("bold");
    currentscore = 0;
    activeplayer = 1;
    score1.innerText = 0;
    score2.innerText = 0;
    player2.style.backgroundColor = "rgba(255, 255, 255, 0)";
    player1.style.backgroundColor = "rgba(255, 255, 255, .4)";
    first.style.color = "#333333";
    second.style.color = "#333333";
    hold.disabled = false;
    roll_dice.disabled = false;
    document.querySelector(`.current-score1`).innerText = 0;
    document.querySelector(`.current-score2`).innerText = 0;
})

roll_dice.addEventListener("click", (e) => {
    let random_number = Math.floor(Math.random() * (6)) + 1;
    console.log(random_number)
    dice.innerHTML = `<img class="dice" src="images/dice-${random_number}.png" alt="">`;
    dice.style.visibility = 'visible';
    player1.style.transition = "all 1s"
    player2.style.transition = "all 1s"
    if (random_number !== 1) {
        currentscore += random_number;
        document.querySelector(`.current-score${activeplayer}`).innerText = currentscore;
    } else {
        document.querySelector(`.current-score${activeplayer}`).innerText = 0;
        activeplayer = activeplayer === 1 ? 2 : 1;
        currentscore = 0;
        first.classList.toggle("bold");
        second.classList.toggle("bold");
        player1.classList.toggle("player_active");
        player2.classList.toggle("player_active");
        box_one.classList.toggle("opacity");
        box_two.classList.toggle("opacity");
    }
})

function none() {
    alert("Please start new game")
}

hold.addEventListener("click", () => {
    player1.style.transition = "all 1s"
    player2.style.transition = "all 1s"
    if (activeplayer === 1) {
        score1.innerText = Number(score1.innerText) + currentscore;
        currentscore = 0
        activeplayer = 2;
        document.querySelector(`.current-score1`).innerText = 0;
        first.classList.toggle("bold");
        second.classList.toggle("bold");
        player1.classList.remove("player_active")
        player2.classList.add("player_active")
        box_one.classList.toggle("opacity");
        box_two.classList.toggle("opacity");
    } else {
        score2.innerText = Number(score2.innerText) + currentscore;
        currentscore = 0
        activeplayer = 1;
        document.querySelector(`.current-score2`).innerText = 0;
        first.classList.toggle("bold");
        second.classList.toggle("bold");
        player1.classList.add("player_active")
        player2.classList.remove("player_active")
        box_one.classList.toggle("opacity");
        box_two.classList.toggle("opacity");
    }

    if (score1.innerText >= 20) {
        first.style.color = "#c7365f";
        player1.style.backgroundColor = "#2f2f2f";
        roll_dice.disabled = true;
        hold.disabled = true
        first.classList.add("bold")
        second.classList.romove("bold");
    } else if (score2.innerText >= 20) {
        second.style.color = "#c7365f";
        player2.style.backgroundColor = "#2f2f2f";
        roll_dice.disabled = true;
        hold.disabled = true
        second.classList.add("bold");
        first.classList.remove("bold")
    }
})

