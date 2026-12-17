let display = document.getElementById("display");
let previous = document.getElementById("previous");

function appendValue(value) {

    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;

}

function clearDisplay() {

    display.value = "";
    previous.innerText = "";

}

function deleteLast() {

    display.value = display.value.slice(0, -1);

}

function calculate() {

    try {

        let expression = display.value;

        if (expression === "") return;

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        previous.innerText = expression + " =";

        // Percentage calculation
        expression = expression.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.value = Number(result.toPrecision(12));

    }

    catch {

        display.value = "Error";

    }

}

// Keyboard Support

document.addEventListener("keydown", function(event) {

    if (/^[0-9+\-*/%.()]$/.test(event.key)) {

        appendValue(event.key);

    }

    else if (event.key === "Enter") {

        calculate();

    }

    else if (event.key === "Backspace") {

        deleteLast();

    }

    else if (event.key === "Escape") {

        clearDisplay();

    }

});