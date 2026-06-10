// Get display element
const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Numbers and Operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        appendValue(key);
    }

    // Enter Key
    else if (key === "Enter") {
        calculate();
    }

    // Backspace Key
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    // Escape Key
    else if (key === "Escape") {
        clearDisplay();
    }
});