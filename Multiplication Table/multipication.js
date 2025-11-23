function generateTable(num) {
    let html = "<table><thead><tr><th>*</th>";
    for (let i = 1; i <= num; i++) {
        html += `<th>${i}</th>`;
    }
    html += "</tr></thead><tbody>";
    for (let row = 1; row <= num; row++) {
        html += `<tr><th>${row}</th>`;
        for (let col = 1; col <= num; col++) {
            html += `<td>${row * col}</td>`;
        }
        html += "</tr>";
    }
    html += "</tbody></table>";
    return html;
}

document.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("outputArea");
    const input = prompt("Enter a positive integer:");
    const n = Number(input);

    if (!Number.isInteger(n) || n <= 0) {
        output.textContent = "Invalid input. Please refresh and enter a positive integer.";
        return;
    }

    output.innerHTML = generateTable(n);
});
