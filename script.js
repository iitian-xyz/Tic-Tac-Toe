let variable = "x";
let turn = document.querySelector("#turn");
let result = document.querySelector("#result");
let winp = document.querySelector("#winp");
let xnum = document.querySelector("#xnum");
let ynum = document.querySelector("#onum");
let drawnum = document.querySelector("#drawnum");
let base = document.querySelector(".base");
let block1 = document.querySelector("#block1");
let block2 = document.querySelector("#block2");
let block3 = document.querySelector("#block3");
let block4 = document.querySelector("#block4");
let block5 = document.querySelector("#block5");
let block6 = document.querySelector("#block6");
let block7 = document.querySelector("#block7");
let block8 = document.querySelector("#block8");
let block9 = document.querySelector("#block9");
let line = document.querySelector("#line");

let plya = document.querySelector("#plya");
let rsbtn = document.querySelector("#rsbtn");

rsbtn.addEventListener("click", () => {
    xnum.innerText = "00";
    ynum.innerText = "00";
    drawnum.innerText = "00";
    for (let block of base.children) {
        block.innerText = "";
    }
    variable = "x";
    turn.innerText = "Player X's turn";
})

plya.addEventListener("click", () => {
    result.close();
})

base.addEventListener("click", (event) => {
    line.innerText = "Three in a row. Well played!"
    let tar = event.target.id;
    let block = document.querySelector("#" + tar);
    if (variable == "x" && block.innerText === "") {
        block.innerText = "x";
        turn.innerText = "Player O's turn";
        variable = "o";
        block.style.color = "#24476B";

    } else if (variable == "o" && block.innerText === "") {
        block.innerText = "o";
        turn.innerText = "Player X's turn";
        variable = "x";
        block.style.color = "#B83232";
    }


    if (block1.innerText == "x" && block2.innerText == "x" && block3.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block4.innerText == "x" && block5.innerText == "x" && block6.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block7.innerText == "x" && block8.innerText == "x" && block9.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block1.innerText == "x" && block4.innerText == "x" && block7.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block2.innerText == "x" && block5.innerText == "x" && block8.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block3.innerText == "x" && block6.innerText == "x" && block9.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }
    if (block1.innerText == "x" && block5.innerText == "x" && block9.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }

    if (block3.innerText == "x" && block5.innerText == "x" && block7.innerText == "x") {
        xnum.innerText = `${Number(xnum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player X Wins! 🎉"
        result.showModal();
    }





    if (block1.innerText == "o" && block2.innerText == "o" && block3.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉"
        result.showModal();
    }
    if (block4.innerText == "o" && block5.innerText == "o" && block6.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉"
        result.showModal();
    }
    if (block7.innerText == "o" && block8.innerText == "o" && block9.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉"
        result.showModal();
    }
    if (block1.innerText == "o" && block4.innerText == "o" && block7.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`;
        for (let block of base.children) {
            block.innerText = "";
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉";
        result.showModal();
    }
    if (block2.innerText == "o" && block5.innerText == "o" && block8.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`;
        for (let block of base.children) {
            block.innerText = "";
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉";
        result.showModal();
    }
    if (block3.innerText == "o" && block6.innerText == "o" && block9.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉";
        result.showModal();
    }
    if (block1.innerText == "o" && block5.innerText == "o" && block9.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`;
        for (let block of base.children) {
            block.innerText = ""
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉";
        result.showModal();
    }

    if (block3.innerText == "o" && block5.innerText == "o" && block7.innerText == "o") {
        ynum.innerText = `${Number(ynum.innerText) + 1}`;
        for (let block of base.children) {
            block.innerText = "";
        }
        variable = "x";
        turn.innerText = "Player X's turn";
        winp.innerText = "Player O Wins! 🎉";
        result.showModal();
    }
    let count=0;
    for (let block of base.children) {
        if (block.innerText != "") {
            count+=1;
        }
    }
    if (count==9){
        winp.innerText = "Draw";
        line.innerText = "";
        result.showModal();
        drawnum.innerText = `${Number(drawnum.innerText) + 1}`;
        variable = "x";
        turn.innerText = "Player X's turn";
        for (let block of base.children) {
            block.innerText = "";
        }
    }
})