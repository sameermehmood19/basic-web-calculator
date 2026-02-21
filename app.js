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
