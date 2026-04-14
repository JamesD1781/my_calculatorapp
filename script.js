function getValues() {
    let first = parseFloat(document.getElementById("first").value);
    let second = parseFloat(document.getElementById("second").value);
    return { first, second };
}

function displayResult(value) {
    document.getElementById("result").value = value;
}

function add() {
    let { first, second } = getValues();
    displayResult(first + second);
}

function subtract() {
    let { first, second } = getValues();
    displayResult(first - second);
}

function multiply() {
    let { first, second } = getValues();
    displayResult(first * second);
}

function divide() {
    let { first, second } = getValues();
    if (second === 0) {
        displayResult("Cannot divide by 0");
    } else {
        displayResult(first / second);
    }
}

function reset() {
    document.getElementById("first").value = "";
    document.getElementById("second").value = "";
    document.getElementById("result").value = "";
