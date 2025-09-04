let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset-button");
let msgcontainer = document.querySelector(".msg-container");
let newgamebutton = document.querySelector("#new-button");
let msg = document.querySelector("#msg");

let turnO = true // playerX playerO
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
const resetGame =()=> {
    turnO = true;
    enableBoxes ();
    msgcontainer.classList.add("hide");
};
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){// playerO
            box.innerText = "O";
            box.classList.add("O"); // Add O class
            turnO = false;
        }else{// playerX
            box.innerText = "X";
            box.classList.add("X"); // Add X class
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});
const disableBoxes =() =>{
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes =() =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText ="";
        box.style.backgroundColor = "pink"; // Reset box color
    }
};
// const enableBoxes = () => {
//     for (let box of boxes) {
//         box.disabled = false;
//         box.innerText = "";
//         box.classList.remove("X", "O"); // Remove color classes
//     }
// };
const showWinner = (winner) => {
    msg.innerText = `conguratulation, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" &&  pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
            }
        }
    }
};
newgamebutton.addEventListener("click", resetGame);
 resetbutton.addEventListener("click", resetGame);
