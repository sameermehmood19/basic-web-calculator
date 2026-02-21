let display = document.querySelector(".input-output input");
let reset = document.querySelector("#key1");
let equal = document.querySelector("#key19");

let allowNumber = true;
let allowOperator = true;
let allowFloat = true;

equal.addEventListener("click", calculate);

function addNumber(num) {
    display.value +=num;
    
}

reset.addEventListener("click", ()=>{
    display.value = "";
    addNumber = function (num) {
        display.value += num; 
    }
    addFloat = function (flt) {
    display.value += flt;
    addFloat = function () {};        
    };
    Operator = function (opt) {
    display.value += opt;
    Operator = function () {};
    addFloat = function (flt) {
    display.value += flt;
    addFloat = function () {};
    };
}
});

function resetCalculator () {
    display.value = "";
    allowNumber = true;
    allowOperator = true;
    allowFloat = true;
}


function addFloat (flt) {
    display.value += flt;
    addFloat = function () {};
}

function Operator (opt) {
    display.value += opt;
    Operator = function () {};
    addFloat = function (flt) {
    display.value += flt;
    addFloat = function () {};
    };
}

function calculate() {
    let expression = display.value;
    display.value = Function("return " + expression)();
    addNumber = function () {};
    addFloat = function () {};
    Operator = function (opt) {
        display.value += opt;
        Operator = function () {};
        addFloat = function (flt) {
        display.value += flt;
    };
    addNumber = function (num) {
        display.value +=num;
    };

    };
}





// ----------------------------------------------------------------------
// let display = document.querySelector(".input-output input");
// let reset = document.querySelector("#key1");
// let equal = document.querySelector("#key19");

// let allowNumber = true;
// let allowOperator = true;
// let allowFloat = true;

// equal.addEventListener("click", calculate);

// reset.addEventListener("click", resetCalculator);

// function resetCalculator() {
//     display.value = "";
//     allowNumber = true;
//     allowOperator = true;
//     allowFloat = true;
// }

// function addNumber(num) {
//     if (!allowNumber) return;
//     display.value += num;
// }

// function addFloat(flt) {
//     if (!allowFloat) return;
//     display.value += flt;
//     allowFloat = false;
// }

// function Operator(opt) {
//     if (!allowOperator) return;
//     display.value += opt;
//     allowOperator = false;
//     allowFloat = true;
// }

// function calculate() {
//     let expression = display.value;
//     display.value = Function("return " + expression)();
//     allowOperator = true;
// }
