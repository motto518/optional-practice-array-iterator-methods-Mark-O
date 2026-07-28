// Using forEach()

let cities = ["St. Louis", "Branson", "Memphis", "Kansas City", "Bangor"];

cities.forEach(city => {
  console.log(city.toUpperCase());
});

// Expected Output:
// ST. LOUIS
// BRANSON
// MEMPHIS
// KANSAS CITY
// BANGOR


// Transforming with map()

let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map(num => num * num);

console.log(squares);

// Expected Output:
// [1, 4, 9, 16, 25]


// Filtering with filter()

let scores = [85, 42, 90, 75, 30, 100];

let highScores = scores.filter(score => score >= 80);

console.log(highScores);

// Expected Output:
// [85, 90, 100]


// Finding with find() and findIndex()

let favoriteFood = ["indian", "pizza", "tacos", "steak", "sandwiches", "japanese"];

// find() returns the first element where the condition is true
let firstLongFood = favoriteFood.find(food => food.length > 4);

// findIndex() returns the index of that same element
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log("First food with more than 4 letters:", firstLongFood);
console.log("Index of that food:", firstLongFoodIndex);

// Expected Output:
// First food with more than 4 letters: pizza
// Index of that food: 1


// Checking Conditions with some() and every()

// St. Louis forecast for late July — it's a hot one! 🌡️
let temperatures = [92, 88, 95, 79, 85];

// some() → true if AT LEAST ONE temp is above 90
let anyAbove90 = temperatures.some(temp => temp > 90);

// every() → true if ALL temps are above 50
let allAbove50 = temperatures.every(temp => temp > 50);

console.log([anyAbove90, allAbove50]);

// Expected Output:
// [true, true]


// Reducing with reduce()

let totalBudget = 2000; // Birthday gift budget: $2000

let prices = [100, 750, 80, 69]; // 4 gift items

// reduce() subtracts each price from the running total (starting at totalBudget)
let remainingBudget = prices.reduce((total, price) => total - price, totalBudget);

console.log("Remaining budget: $" + remainingBudget);

// Expected Output:
// Remaining budget: $1001
// ✅ $1001 >= 0, so all items fit within the budget!