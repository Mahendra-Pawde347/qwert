/*

# Type Coercion in JavaScript

Type Coercion means automatically or manually converting one data type into 
another(like string → number, boolean → string, etc.).

JavaScript is a loosely typed language, so it automatically converts data types when required.

1. Types of Type Coercion

There are two types: 

Implicit Type Coercion (Automatic)
Explicit Type Coercion (Manual)

2. Implicit Type Coercion (Automatic Conversion)

When JavaScript automatically converts data types, it is called implicit coercion.

Example 1: String + Number
let result = "5" + 2;
console.log(result);

Output: 52

Explanation

Number 2 is converted to string

"5" + "2" → "52"

Example 2: String - Number
let result = "5" - 2;
console.log(result);

Output: 3

Explanation

"5" is converted to number

5 - 2 = 3

Example 3: Boolean Conversion
let result = true + 1;
console.log(result);

Output: 2

Explanation

true = 1
false = 0

So:

1 + 1 = 2

Example 4
console.log("10" * "2");

Output: 20

Both strings converted to numbers.

3. Explicit Type Coercion (Manual Conversion)

When developer manually converts the data type, it is called explicit coercion.

JavaScript provides built-in functions for conversion.

1. Convert to Number

Number()
let str="100";
console.log(typeof(str));

let num=Number(str);
console.log(typeof(num))

Output:
string
number

parseInt()
let num = parseInt("50");
console.log(num);

Output: 50

parseFloat() - convert a string into a floating-point (decimal) number
let num = parseFloat("10.25");
console.log(num);

Output: 10.25

2. Convert to String
String()

let num=300;
console.log(typeof(num));

let num2=String(num);
console.log(num2)
console.log(typeof(num2));

Output:
number
300
string
----

.toString() - convert a value into a string.

let num=300;
console.log(typeof(num));

let num2=num.toString();
console.log(typeof(num2));

Output: 
number
string

3. Convert to Boolean
Boolean()
Boolean(1)      // true
Boolean(0)      // false
Boolean("")     // false
Boolean("Hello") // true

4. Truthy and Falsy Values
Falsy Values (converted to false)
false
0
""
null
undefined
NaN

Example

if(0){
   console.log("True");
}else{
   console.log("False");
}

Output: False

Truthy Values

All values except falsy are truthy.

Example

"hello"
1
[]
{}
true

5. Comparison with Type Coercion
== (Loose Equality)

Performs type conversion.

console.log(5 == "5");

Output: true

=== (Strict Equality)

Does not convert type.

console.log(5 === "5");

Output: false

6. Practical Example
let a = "10";
let b = 5;

console.log(a + b);  // "105"
console.log(a - b);  // 5
console.log(a * b);  // 50
console.log(a / b);  // 2

7. Quick Summary
Operation	Conversion
String + Number	Number → String
String - Number	String → Number
true + number	true = 1
false + number	false = 0
==	Type conversion
===	No conversion
//------------------------------------------

let s="Welcome";
console.log(s) //Welcome
console.log(s.charAt(2)); //l
console.log(s.charAt(4)); //o
console.log(s.concat("To JavaScript").concat(" Programming")); 
//WelcomeTo JavaScript Programming
s="Welcome to JavaScript"
console.log(s) //Welcome to JavaScript
console.log(s.replace("JavaScript","java"))//Welcome to java
//-----------------------------------------

s="welcome"
console.log(s.substring(0,3)); //wel
console.log(s.substring(3,7)); //come

s="WELcome"
console.log(s.toLowerCase()); //welcome
console.log(s.toUpperCase()); //WELCOME
//--------------------------

let s="welcome to kjavascript";

let arr=s.split(" ");
console.log(arr)
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);

arr.sort((a, b) => {
const nameA = a.toUpperCase();
const nameB = b.toUpperCase();
if (nameA < nameB) {
return -1; // a comes first
}
if (nameA > nameB) {
return 1; // b comes first
}
return 0; // names are equal
});
console.log(arr)


arr.sort((a, b) => {
const nameA = a.toUpperCase();
const nameB = b.toUpperCase();
if (nameA < nameB) {
return 1; // b comes first
}
if (nameA > nameB) {
return -1; // a comes first
}
return 0; // names are equal
});
console.log(arr);
//------------------------------
s="   Welcome ";
console.log(s);
console.log(s.trim());
//------------------------
let firstName = 'Alice';
let lastName = "Smith";
let message = `Hello, ${firstName}!`;
console.log(firstName)
console.log(lastName)
console.log(message)
//---------------------------

s="welcome";
console.log(s.length);

console.log('apple'.indexOf('p'));
console.log('banana'.slice(1, 4))
//---------------------------

let greeting = 'Hello';
let name = 'Bob';
let fullMessage = greeting + ', ' + name + '!'; // "Hello, Bob!"
console.log(fullMessage);
//----------------------------

let item = 'laptop';
let price = 1200;
let report = `
The item is: ${item}.
The total cost is: $${price * 1.05} (including tax).`;
console.log(report);
//-------------------------------

let a = 10 + '5'; // "105" (10 is converted to "10", then concatenated)
let b = 'Hello' + 5; // "Hello5"
let c = 10 - '5'; // 5 (The string "5" is converted to the number 5)
let d = 10 * '5'; // 50
let e = 10 / 'two'; // NaN (Cannot convert "two" to a number)
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);
//--------------------------------------

let strNum = '100';
let num = Number(strNum); // 100 (a number)
let numStr = String(100); // "100" (a string)
let price1 = parseInt('19.99 dollars'); // 19 (only the integer part is parsed)
console.log(strNum);
console.log(num);
console.log(numStr);
console.log(price1);
//----------------------------------------

//Example:2)
let str="9";
console.log(typeof(str))
console.log(+str)
console.log(typeof(+str))
let num=10;
console.log(num)
console.log(typeof(num))
console.log(typeof(num+""));

//Example:3)
//split string using , and sort it in ascending order
let s="Welcome,to,Java,Script";
let arr=s.split(",");
console.log(arr)
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr.sort())

let pqr1=arr.sort((a,b)=>a.localeCompare(b))
console.log(pqr1)

*/


