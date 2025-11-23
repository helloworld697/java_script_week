//Array with some fruits
const fruits = ["apple", "banana", "orange", "grape", "kiwi"];

//The fruits array to the user
console.log(`Fruits: ${JSON.stringify(fruits)}`);

//The fruits we have
console.log(`Length of Fruits: ${fruits.length}`);

//Fruits at index 2
console.log(`Element at Index 2: "${fruits[2]}"`);

//The last fruit by using the array length
console.log(`Last Element of Fruits: "${fruits[fruits.length - 1]}"`);

//An empty array to store vegetables
const vegetables = [];

// Ask the user to enter 3 vegetables and add them to the array
for (let i = 1; i <= 3; i++) {
const vegetable = prompt(`Please enter vegetable ${i}:`);
vegetables.push(vegetable);
}

// Show the vegetables entered
console.log(`Vegetables: ${JSON.stringify(vegetables)}`);

// Show how many vegetables were input
console.log(`Length of Vegetables: ${vegetables.length}`);
