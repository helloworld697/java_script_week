// Prompt the user to enter the lengths of the three sides
const side1 = Number(prompt("Enter length of side 1:"));
const side2 = Number(prompt("Enter length of side 2:"));
const side3 = Number(prompt("Enter length of side 3:"));

const resultEl = document.getElementById("triangleResult");

// Check if inputs are valid positive numbers
if (!(side1 > 0 && side2 > 0 && side3 > 0)) {
    resultEl.textContent = "Invalid input: Sides must be positive numbers.";
} else if (!(side1 + side2 > side3 && side2 + side3 > side1 && side1 + side3 > side2)) {
    // Check triangle inequality
    resultEl.textContent = "The given lengths do not form a triangle.";
} else {
    // Use logical operators to determine triangle type
    if (side1 === side2 && side2 === side3) {
        resultEl.textContent = "The triangle is equilateral.";
    } else if (side1 === side2 || side2 === side3 || side1 === side3) {
        resultEl.textContent = "The triangle is isosceles.";
    } else if (!(side1 === side2 || side2 === side3 || side1 === side3)) {
        // Using ! to confirm no two sides are equal
        resultEl.textContent = "The triangle is scalene.";
    }
}
