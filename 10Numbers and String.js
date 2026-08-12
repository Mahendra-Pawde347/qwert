/*

# Numbers and String:

Numbers and Strings are two of the most fundamental primitive 
data types. Numbers and String are the default object of JavaScript.

Unlike many other languages that have int, float, and double, 
JavaScript has a single type for all numbers: Number.

• Type: They are stored as 64-bit floating-point values (IEEE 754).

• BigInt: For extremely large integers beyond $2^{53} - 1$, JavaScript uses the 
BigInt type (written with an n at the end, e.g., 100n).

# Special Numeric Values
• NaN (Not a Number): Result of an undefined or erroneous mathematical 
operation (e.g., 0 / 0 or "abc" * 10).
• Infinity / -Infinity: Result of dividing by zero (e.g., 5 / 0).

//Ex 01:
let pi=3.14159;
console.log(pi.toFixed(2)); //3.14
console.log(pi.toFixed(8)); //3.14159000

console.log(Number.isInteger(10)); //true

//Ex:02
let item="book";
let price=15.99;
let details= ` The ${item} cost is $${price}.` ;
//$ is used to select the first matching element
//$$ is used to select all matching elements.

console.log(details);

🔹 What are backticks `
Used to create strings
Allow variable embedding using ${}

//Ex03:
let integer=42;
let float=3.14159;
let largeNumber=1.2e+6 ;
console.log(integer);
console.log(float);
console.log(largeNumber);

console.log(Math.sqrt(-1)) //Nan = not a number
console.log(Math.sqrt(25)) //5
console.log(0/0) //Nan

console.log(10/0) //Infinity
console.log((3.1439).toFixed(2)) //3.14

let r=(123.456).toPrecision(4)
console.log(r) //123.5
console.log(typeof(r)) //string
console.log(Math.round(4.7)) //5
console.log(Math.random()) //0.15554654964581482 //every execution value change
console.log(Math.pow(5, 3)) //125
console.log(typeof(String(123))) //string

//Checks if a value is a whole number.
console.log(Number.isInteger(10.5)) //false

//Checks if a value is exactly NaN
console.log(Number.isNaN(0/0));//true

//Checks if a value is a finite number.
Number.isFinite(Infinity) //true

//Parses a string and returns a floating point number.
Number.parseFloat("10.5px") //// 10.5

//toFixed(digits)
let price = 45.6789;
console.log(price.toFixed(2)) //45.68

//toPrecision(size)
let num = 13.3714;
console.log(num.toPrecision(2)); // "13"
console.log(num.toPrecision(3)); //13.4

//toString(radix)
let num1 = 255;
console.log(num1.toString(16)); // "ff" (hexadecimal)


Math.round(x): Rounds to the nearest integer.
• Math.floor(x): Rounds down to the nearest integer.
• Math.ceil(x): Rounds up to the nearest integer.
• Math.random(): Returns a random number between 0 (inclusive) and 1 
(exclusive).

*/
