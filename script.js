//access id in js
let resultInput = document.getElementById("result");

//1:for values
function appendValue(value) {
    resultInput.value += value;
}

//2:delete
function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

//3:reset
function reset() {
    resultInput.value = '';
}

//4:calculation
function calculate() {
    try {
        resultInput.value = eval(resultInput.value);
    }
    catch {
        resultInput.value = "Error";
    }
}