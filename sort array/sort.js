function sortArray(arr) {

    return [...arr].sort((a, b) => a - b);
}

const numbers = [5, 12, 8, 3, 10];

console.log("Original array:", numbers);

const sortedNumbers = sortArray(numbers);

console.log("Sorted array:", sortedNumbers);
