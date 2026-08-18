let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true for O, false for X
const winningCombinations = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    enabledboxes();
    msgcontainer.style.display = "none";
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box clicked");
        // box.innerHTML = turnO ? "O" : "X";
        // turnO = !turnO;

        if (turnO) {
            box.innerText = "O";
            box.style.color = "#00ADB5";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#EEEEEE";
            turnO = true;
        }

    box.disabled = true;
        checkWinner();
    });
});

const disabledboxes = () => {
    for (let box of boxes){
        box.disabled =true
    }
}
const enabledboxes = () => {
    for (let box of boxes){
        box.disabled =false
        box.innerText = "";
    }
}

const showwinnwer = (winner) => {
    msg.innerText = `congratulation ${winner} is winner`;
    msgcontainer.style.display = "flex";

}

const checkWinner = () => {
    for (let pattern of winningCombinations) {
        position1val = boxes[pattern[0]].innerText;
        position2val = boxes[pattern[1]].innerText;
        position3val = boxes[pattern[2]].innerText;

        if(position1val !== "" && position2val !== "" && position3val !== ""){
            if (position1val === position2val && position2val === position3val) {
                let winner = position1val;
                console.log("winner" , winner);
                showwinnwer(winner);
            }
        }

    }
}

resetbtn.addEventListener("click", resetGame);
newbtn.addEventListener("click", resetGame);