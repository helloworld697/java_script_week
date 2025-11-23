// Prompt the user once with split input for two points (x1,y1 and x2,y2)
const input = prompt("Enter coordinates of two points separated by comma. Format: x1,y1,x2,y2");

if (input) {
    // Split input string into an array of strings
    const coords = input.split(',').map(Number);

    if (coords.length === 4 && coords.every(n => !isNaN(n))) {
        const [x1, y1, x2, y2] = coords;
        // Calculate Euclidean distance
        const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

        // Display the result in the paragraph with id="result"
        const resultEl = document.getElementById('result');
        resultEl.textContent = `The distance between (${x1}, ${y1}) and (${x2}, ${y2}) is ${distance.toFixed(3)}`;
    } else {
        alert("Invalid input. Please enter exactly four numbers separated by commas.");
    }
} else {
    alert("No input provided.");
}
