const n = Number(prompt("Enter a positive integer:"));
const resultEl = document.getElementById("result");

if (!Number.isInteger(n) || n <= 0) {
    resultEl.textContent = "Invalid input. Please enter a positive integer.";
} else {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    resultEl.textContent = `The sum of natural numbers from 1 to ${n} is ${sum}.`;
}
