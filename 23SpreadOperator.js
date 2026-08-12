/*

# Spread Operator:

The Spread Operator (...) in JavaScript is used to expand or spread elements of an iterable 
(like arrays, objects, or strings) into individual elements. It is very useful for copying, 
merging, and passing values.

It was introduced in ECMAScript 6 (ES6).

1. Syntax of Spread Operator

...variable

It spreads the values of an array, object, or iterable.

Example:

let arr = [10, 20, 30];
console.log(...arr);

Output: 10 20 30

The array elements are spread individually.

# 2.Spread Operator with Arrays

Example 1: Copy an Array

let arr1 = [1,2,3];
let arr2 = [...arr1];

console.log(arr2);

Output: [1,2,3]

Explanation

...arr1 - spreads all elements.

Creates a new copy of the array.

Example 2: Merge Arrays

let a = [1,2];
let b = [3,4];

let c = [...a, ...b];

console.log(c);

Output: [1,2,3,4]

Explanation

Both arrays are combined into one array.

Example 3: Add Elements While Copying

let arr = [2,3];

let newArr = [1, ...arr, 4];

console.log(newArr);

Output

[1,2,3,4]

3. Spread Operator with Objects

You can copy or merge objects using spread.

Example 1: Copy Object

let obj1 = {
        name:"Mahendra", 
        age:25
        };

let obj2 = {...obj1};

console.log(obj2);

Output: {name:"Mahendra", age:25}

Example 2: Merge Objects

let obj1 = {name:"Mahendra"};
let obj2 = {age:25};

let obj3 = {...obj1, ...obj2};

console.log(obj3);

Output: {name:"Mahendra", age:25}

Example 3: Override Object Properties

let obj1 = {
            name:"Mahendra", 
            age:25
            };

let obj2 = {...obj1, age:30};

console.log(obj2);

Output: {name:"Mahendra", age:30}

Explanation

The last value overrides the previous value.

# 4. Spread Operator with Function Arguments

Spread can pass array elements as individual function parameters.

function add(a,b,c)
{
 return a+b+c;
}

let numbers = [10,20,30];

console.log(add(...numbers));

Output: 60

Explanation

...numbers becomes

add(10,20,30)

# 5. Spread Operator with Strings

Strings are iterable, so they can be spread.

let str = "JavaScript";

let arr = [...str];

console.log(arr);

Output: ['J','a','v','a','S','c','r','i','p','t']

# 6. Spread Operator vs Rest Operator

Both use ... but are different.

Spread Operator	                                Rest Operator

Expands elements	                            Collects elements
Used in arrays, objects, function calls	        Used in function parameters

Example:

Spread

let arr = [1,2,3];
console.log(...arr);

Rest

function sum(...numbers)
{
 console.log(numbers);
}
sum(1,2,3);

Output: [1,2,3]

7. Practical Example

let students1 = ["Ram","Shyam"];
let students2 = ["Amit","Rahul"];

let allStudents = [...students1, ...students2];
console.log(allStudents);

Output: ["Ram","Shyam","Amit","Rahul"]

8. Advantages of Spread Operator

✔ Makes code short and clean
✔ Easy array copying
✔ Easy array merging
✔ Easy object cloning
✔ Useful in function arguments

*/