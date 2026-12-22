const form = document.getElementById("calculator");
const result = document.getElementById("result");

// Принимаем и точку, и запятую в десятичной дроби.
function readNumber(id) {
    const text = document.getElementById(id).value.trim().replace(",", ".");
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(text)) return NaN;
    return Number(text);
}

function showResult(text, error = false) {
    result.textContent = text;
    result.classList.toggle("error", error);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const a = readNumber("first");
    const b = readNumber("second");
    const operation = document.getElementById("operation").value;

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        showResult("Введите два числа", true);
        return;
    }
    if (operation === "/" && b === 0) {
        showResult("На ноль делить нельзя", true);
        return;
    }

    let answer;
    switch (operation) {
        case "+": answer = a + b; break;
        case "-": answer = a - b; break;
        case "*": answer = a * b; break;
        case "/": answer = a / b; break;
    }

    if (!Number.isFinite(answer)) {
        showResult("Слишком большое число", true);
        return;
    }
    // Убираем погрешность вида 0.1 + 0.2 = 0.30000000000000004.
    showResult(String(Number(answer.toPrecision(12))).replace(".", ","));
});

form.addEventListener("reset", function () {
    showResult("—");
});
