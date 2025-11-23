function sortArray(numbers, order) {

  let sortedArray = [...numbers];
  
  if (order === "asc") {
    sortedArray.sort((a, b) => a - b);
  } else if (order === "desc") {
    sortedArray.sort((a, b) => b - a);
  } else {
    console.warn("Invalid order parameter. Use 'asc' or 'desc'.");
  }
  
  return sortedArray;
}

const numbers = [5, 2, 8, 1, 9];

console.log("Original array:", numbers);
console.log("Sorted ascending:", sortArray(numbers, "asc"));
console.log("Sorted descending:", sortArray(numbers, "desc"));
