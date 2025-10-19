alert("List of fruits");
let fruits = [];

// Adding elements using push (adds to end)
alert("Adding elements using push (adds to end)");
fruits.push("Apple");
fruits.push("Banana");

// Adding element at the beginning using unshift
alert("Adding element at the beginning using unshift");
fruits.unshift("Mango");

alert("After push and unshift: " + fruits.join(", "));  // Mango, Apple, Banana

// Removing last element using pop
alert("Removing last element using pop");
let lastFruit = fruits.pop();
alert("Popped: " + lastFruit);  // Banana

// Removing first element using shift
alert("Removing first element using shift");
let firstFruit = fruits.shift();
alert("Shifted: " + firstFruit);  // Mango

// Nested if to check remaining fruit
alert(" Nested if to check remaining fruit");
if (fruits.length > 0) {
    if (fruits[0] === "Apple") {
        alert("Apple is the only fruit left.");
    } else {
        alert("Another fruit is left: " + fruits[0]);
    }
} else {
    alert("No fruits left.");
}
