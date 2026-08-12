/*
#Function Hoisting in JavaScript

1. What is Function Hoisting?

Function Hoisting allows you to use a function before it is declared in the code when using a 
function declaration.

JavaScript moves the function declaration to the top of the scope during the compilation phase.

2. Syntax of Function Declaration 

function functionName(parameters) {
    // code to execute
}

3. Example of Function Hoisting

greet();   // Calling function before declaration
function greet()   //declaration
{         
    console.log("Hello Mahendra");
}

Output: Hello Mahendra

Explanation

JavaScript reads the entire code first.
It hoists the function declaration to the top.
So the engine treats the code like this:

function greet() {
    console.log("Hello Mahendra");
}
greet();

Therefore the function works even if it is called before declaration.

4. Function Hoisting with Parameters Example

add(10, 20);
function add(a, b) {
    console.log(a + b);
}

Output: 30

5. Function Expression (No Hoisting)

Function expressions are NOT hoisted.

Syntax:
const functionName = function(parameters) {
    // code
};

Example: sayHello();

const sayHello = function() {
    console.log("Hello");
};

Output
ReferenceError: Cannot access 'sayHello' before initialization

Explanation

Here only the variable is hoisted, not the function value.

JavaScript treats it like:

const sayHello; // hoisted but not initialized

sayHello(); // error

6. Arrow Functions and Hoisting

Arrow functions are also not hoisted.

Example:

hello();
const hello = () => {
    console.log("Hello World");
};

Output: ReferenceError

7. Difference Between Function Declaration and Function Expression

Feature	                    Function Declaration	    Function Expression
Hoisting	                Yes	                        No
Call before declaration	    Yes	                        No
Syntax	                    function test(){}	        const test = function(){}

#8. Real Example

console.log(square(5));
function square(num) {
    return num * num;
}

Output: 25


Because the function is hoisted.

# 9. Hoisting Inside Block Scope

{
    function show() 
    {
        console.log("Inside Block");
    }
}
show();

In modern JavaScript (strict mode), block-scoped function behavior may vary, so it is not 
recommended.

# 10. Key Points to Remember

✔ Function declarations are fully hoisted
✔ Function expressions are not hoisted
✔ Arrow functions are not hoisted
✔ Only declaration is hoisted, not initialization

*/

//function expression(Anonymous)

const add=function(a,b)
{
    return a+b;
}
console.log(add(10,20));