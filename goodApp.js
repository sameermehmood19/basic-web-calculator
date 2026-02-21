let display = document.querySelector(".input-output input");
let reset = document.querySelector("#key1");
let equal = document.querySelector("#key19");
let keysContainer = document.querySelector(".keys");

let allowNumber = true;
let allowOperator = true;
let allowFloat = true;

equal.addEventListener("click", calculate);

// Button click animation
keysContainer.addEventListener("click", function (e) {
    let btn = e.target.closest("button");
    if (!btn) return;
    btn.classList.remove("animate-press");
    void btn.offsetWidth;
    btn.classList.add("animate-press");
    btn.addEventListener("animationend", function removePress() {
        btn.classList.remove("animate-press");
        btn.removeEventListener("animationend", removePress);
    }, { once: true });
});

function flashDisplay() {
    display.classList.remove("animate-display");
    void display.offsetWidth;
    display.classList.add("animate-display");
    display.addEventListener("animationend", function removeFlash() {
        display.classList.remove("animate-display");
        display.removeEventListener("animationend", removeFlash);
    }, { once: true });
}

function addNumber(num) {
    display.value += num;
    flashDisplay();
}

reset.addEventListener("click", function () {
    display.value = "";
    flashDisplay();
    addNumber = function (num) {
        display.value += num;
        flashDisplay();
    };
    addFloat = function (flt) {
        display.value += flt;
        addFloat = function () {};
        flashDisplay();
    };
    Operator = function (opt) {
        display.value += opt;
        Operator = function () {};
        addFloat = function (flt) {
            display.value += flt;
            addFloat = function () {};
        };
        flashDisplay();
    };
});

function resetCalculator () {
    display.value = "";
    allowNumber = true;
    allowOperator = true;
    allowFloat = true;
}


function addFloat(flt) {
    display.value += flt;
    addFloat = function () {};
    flashDisplay();
}

function Operator(opt) {
    display.value += opt;
    Operator = function () {};
    addFloat = function (flt) {
        display.value += flt;
        addFloat = function () {};
    };
    flashDisplay();
}

function calculate() {
    let expression = display.value;
    display.value = Function("return " + expression)();
    flashDisplay();
    addNumber = function (num) {
        display.value += num;
        flashDisplay();
    };
    addFloat = function () {};
    Operator = function (opt) {
        display.value += opt;
        Operator = function () {};
        addFloat = function (flt) {
            display.value += flt;
            addFloat = function () {};
        };
        flashDisplay();
    };
}