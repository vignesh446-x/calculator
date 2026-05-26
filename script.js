const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const operators = ["+", "-", "*", "/"];

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            clearDisplay();
            return;
        }

        if (value === "DEL") {
            deleteLast();
            return;
        }

        if (value === "=") {
            calculate();
            return;
        }

        if (value === "%") {
            applyPercent();
            return;
        }

        appendValue(value);
    });
});

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    if (display.value.length <= 1) {
        display.value = "0";
        return;
    }

    display.value = display.value.slice(0, -1);
}

function appendValue(value) {
    const current = display.value;
    const lastChar = current.slice(-1);

    if (current === "0" && value !== ".") {
        display.value = value;
        return;
    }

    if (operators.includes(value)) {
        if (operators.includes(lastChar)) {
            display.value = current.slice(0, -1) + value;
            return;
        }
    }

    if (value === ".") {
        const parts = current.split(/([+\-*/])/);
        const lastPart = parts[parts.length - 1];

        if (lastPart.includes(".")) {
            return;
        }
    }

    display.value = current + value;
}

function calculate() {
    let expression = display.value;
    expression = expression.replace(/[+\-*/]+$/, "");

    try {
        const result = Function(`"use strict"; return (${expression})`)();
        display.value = String(result);
    } catch (error) {
        display.value = "Error";
    }
}

function applyPercent() {
    const value = parseFloat(display.value);

    if (!Number.isNaN(value)) {
        display.value = String(value / 100);
    }
}
