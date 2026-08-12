/*

# Array Destructuring in JavaScript (Detailed Explanation)

Array Destructuring is an ES6 feature that allows you to extract values from an array and assign
them to variables easily. It makes code shorter, cleaner, and easier to read.

# 1. Basic Syntax

let arr = [10, 20, 30];

let [a, b, c] = arr;

console.log(a); // 10
console.log(b); // 20
console.log(c); // 30

Explanation:

a gets the first value
b gets the second value
c gets the third value

Instead of writing:

let a = arr[0];
let b = arr[1];
let c = arr[2];

Destructuring does it in one line.

# 2. Skipping Values

You can skip elements using comma (,).

let numbers = [10, 20, 30, 40];

let [a, , c] = numbers;

console.log(a); // 10
console.log(c); // 30

Here:

20 is skipped

# 3. Default Values

If the array does not contain enough values, default values are used.

let arr = [5];

let [a, b = 10] = arr;

console.log(a); // 5
console.log(b); // 10

Here:

b gets default value 10 because second element does not exist.

# 4. Using Rest Operator (...)

You can collect remaining elements using rest operator.

let numbers = [1, 2, 3, 4, 5];
let [a, b, ...rest] = numbers;

console.log(a); // 1
console.log(b); // 2
console.log(rest); // [3,4,5]

# 5. Swapping Variables

Destructuring is commonly used for swapping variables.

let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a); // 20
console.log(b); // 10

Without destructuring we need a temporary variable.

# 6. Destructuring in Function Return

If a function returns an array, destructuring makes it easy.

function getValues() {
    return [100, 200];
}
let [a, b] = getValues();

console.log(a); // 100
console.log(b); // 200

# 7. Nested Array Destructuring

You can destructure nested arrays.

let arr = [10, [20, 30]];

let [a, [b, c]] = arr;

console.log(a); // 10
console.log(b); // 20
console.log(c); // 30

# 8. Destructuring in Function Parameters

You can destructure arrays directly in function parameters.

function display([a, b]) {
    console.log(a);
    console.log(b);
}
display([10, 20]);

Output: 

10
20

# 9. Ignoring Remaining Values

let arr = [1,2,3,4,5];

let [a,b] = arr;

console.log(a); // 1
console.log(b); // 2

Remaining values 3,4,5 are ignored.

# 10. Practical Example

let student = ["Mahendra", 25, "Pune"];

let [name, age, city] = student;

console.log(name); // Mahendra
console.log(age); // 25
console.log(city); // Pune

# Advantages of Array Destructuring

Short and clean code
Easy variable assignment
Useful for swapping values
Works well with functions
Improves readability

*/
