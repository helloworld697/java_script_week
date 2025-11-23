//Empty array to store numbers
let numbers = [];
let addMore = true;

// Collect numbers until user enters 'done'
while (addMore) {
let input = prompt("Enter a number (or 'done' to finish):");
if (
    input === null ||
    input.trim().toLowerCase() === "done"
) {
    addMore = false;
} else {
    let num = parseInt(input, 10);
    if (!isNaN(num)) {
    numbers.push(num);
    }
 }
}

// Display even numbers using for loop
let evenArr = [];
for (let num of numbers) {
    if (num % 2 === 0) {
    evenArr.push(num);
}
}

// Output even numbers to HTML
document.getElementById('evenNumbers').innerHTML = evenArr.length > 0
? evenArr.join(', ')
: 'No even numbers entered.';

// Display end message
document.getElementById('endMessage').innerHTML = 'End of program.';