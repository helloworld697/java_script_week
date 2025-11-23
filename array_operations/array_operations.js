// Create an empty array
let numbers = [];

// Prompt the user to enter 5 numbers and add each using push()
for (let i = 0; i < 5; i++) {
    let num = parseFloat(prompt(`Enter number ${i + 1}:`));
    numbers.push(num);
}

// Display the numbers array
console.log("Numbers entered:", numbers);

// Prompt the user for a number to check
let checkNum = parseFloat(prompt("Enter a number to check if it's in the array:"));

// Check if the number is included in the array
if (numbers.includes(checkNum)) {
    console.log(`Number ${checkNum} is FOUND in the array.`);
} else {
    console.log(`Number ${checkNum} is NOT FOUND in the array.`);
}

// Remove the last number using pop()
let removedNum = numbers.pop();
console.log(`Removed the last number (${removedNum}).`);

// Display updated array
console.log("Updated array after pop():", numbers);

// Sort the array in ascending numerical order
numbers.sort((a, b) => a - b);
console.log("Sorted array in ascending order:", numbers);
