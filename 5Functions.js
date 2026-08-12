/*
#5. functions 

function is a block of reusable code designed to perform a specific task. 
Functions help make code modular, reusable, and easier to maintain.

1. What is a Function in JavaScript

A function is executed when it is called (invoked).

Example:

function greet() {
    console.log("Hello, Welcome to JavaScript!");
}
greet(); // calling the function(invoke)

Output: Hello, Welcome to JavaScript!

2. Basic Syntax of a Function

function functionName(parameters) {
    // code to be executed
    return value; // optional
}

#Explanation

function → keyword used to define a function
functionName → name of the function
parameters → inputs passed to the function
return → sends result back to the caller

#3. Function Without Parameters

A function that does not take any input.

Example:

function showMessage() {
    console.log("This is a function without parameters");
}
showMessage();

Output: This is a function without parameters

# 4. Function With Parameters

Parameters allow passing values to the function.

Example:

function add(a, b) {
    console.log(a + b);
}
add(5, 3);

Output: 8

# 5. Function With Return Value

A function can return a value using the return keyword.

Example:

function multiply(a, b) {
    return a * b;
}
let result = multiply(4, 5);
console.log(result);

Output: 20

# 6. Function Expression

A function stored in a variable.

Syntax:

let variableName = function(parameters) {
    // code
};

Example:

let greet = function(name) {
    console.log("Hello " + name);
};
greet("Mahendra");

Output: Hello Mahendra

# 7. Arrow Function (ES6)

A shorter way to write functions.

Syntax:

const functionName = (parameters) => {
    // code
};

Example:

const add = (a, b) => {
    return a + b;
};
console.log(add(10, 20));

Output: 30

Shorter version:

const add = (a, b) => a + b;

console.log(add(10,20));

8. Default Parameters

Parameters can have default values.

Example:

function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();
greet("Mahendra");

Output:
Hello Guest
Hello Mahendra

# 9. Anonymous Function

A function without a name.

Example:

setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);

10. Immediately Invoked Function Expression (IIFE)

A function that runs immediately after being defined.

Example:

(function() {
    console.log("This function runs immediately");
})();

Output: This function runs immediately

# 11. Example Program Using Function

Example: Find factorial using function

function factorial(num) {
    let fact = 1;

    for (let i=1; i<=num; i++) {
        fact = fact * i;
    }
    return fact;
}
console.log(factorial(5));

Output: 120

# 12. Advantages of Functions

Code Reusability – Write once, use many times

Better Organization – Code becomes structured

Easy Debugging – Problems can be found easily

Reduces Code Repetition
*/

/*
//1
function greet(name){

    return "Hello "+name+"!";
}
console.log(greet("Alice"))

//2
function add(a,b){
    console.log(a+b);
}
add(10,20);

//3
function add(a,b){
    return a+b;
}
let result =add(20,30);
console.log(result);

//4
function greeting(){
console.log("Hey Good Morning");
}
greeting();

//5
function greeting()
 {
    return "Hey good evening";
 }
let msg = greeting();
console.log(msg);

//6 aarow function

const add=(a,b)=>{

let result=a-b;
//let result=a*b;
return result;
}
console.log(add(20,10));

*/

