/*
1. What is an Array?

An array is an ordered collection of elements stored in a single variable.

Example:

let fruits = ["Apple", "Mango", "Banana", "Orange"];

Here:

fruits → Array name

"Apple", "Mango", "Banana", "Orange" → Elements

Index starts from 0

Index	Value
0	    Apple
1	    Mango
2	    Banana
3	    Orange

Access element:

console.log(fruits[0]); // Apple
console.log(fruits[2]); // Banana

# 2. Creating Arrays in JavaScript

1. Using Array Literal (Most Common)

let numbers = [10, 20, 30, 40];

2. Using Array Constructor
let numbers = new Array(10, 20, 30, 40);

3. Empty Array
let arr = [];

# 3. Array with Different Data Types

JavaScript arrays can store multiple data types.

let data = ["Mahendra", 25, true, 45.6];
console.log(data);

Output: ["Mahendra", 25, true, 45.6]

# 4. Array Properties

length

Returns number of elements.

let fruits = ["Apple","Mango","Banana"];
console.log(fruits.length);

Output: 3

# 5. Common Array Methods

1. push()

Adds element at the end.

let fruits = ["Apple","Mango"];

fruits.push("Banana");
console.log(fruits);

Output: ["Apple","Mango","Banana"]

2. pop() - Removes last element.

let fruits = ["Apple","Mango","Banana"];
fruits.pop();
console.log(fruits);

Output: ["Apple","Mango"]

3. shift() - Removes first element.

let fruits = ["Apple","Mango","Banana"];
fruits.shift();
console.log(fruits);

Output: ["Mango","Banana"]

4. unshift()

Adds element at beginning.

let fruits = ["Mango","Banana"];
fruits.unshift("Apple");
console.log(fruits);

Output: ["Apple","Mango","Banana"]

# 6. Looping Through Arrays

#Using for loop:-

let fruits = ["Apple","Mango","Banana"];

for(let i=0; i<fruits.length; i++)
{
    console.log(fruits[i]);
}

O/p:
Apple
Mango
Banana

#Using forEach():-

let fruits = ["Apple","Mango","Banana"];

fruits.forEach(function(item)
{
    console.log(item);
});

# 7. Array Methods for Searching

indexOf()

Finds position.

let fruits = ["Apple","Mango","Banana"];
console.log(fruits.indexOf("Mango"));

Output: 1

# 8. Adding or Removing Elements Using splice()

let fruits = ["Apple","Mango","Banana"];
fruits.splice(1,1); //(0,1)-["Mango","Banana"]-(2,1)["Apple","Mango"]
console.log(fruits);

//Element at index 1 is "Mango".
So "Mango" gets removed.

Output: ["Apple","Banana"]

Explanation: splice(start index, number of elements to remove)

# 9. Combining Arrays

concat()
let a = [1,2,3];
let b = [4,5,6];

let c = a.concat(b);
console.log(c);

Output: [1,2,3,4,5,6]

# 10. Converting Array to String

let fruits = ["Apple","Mango","Banana"];
console.log(fruits.toString());

Output: Apple,Mango,Banana

# 11. Multidimensional Array

Array inside another array.

let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

console.log(matrix[1][2]);

Output: 6

🔹 Explanation in Simple Words

Row:
matrix[0] → first row → [1,2,3]
matrix[1] → second row → [4,5,6]
matrix[2] → third row → [7,8,9]

Column:
Column 0 → 1, 4, 7
Column 1 → 2, 5, 8
Column 2 → 3, 6, 9

Indexing starts from 0.

# 12. Example Program

let students = ["Rahul","Amit","Mahendra"];

students.push("Ravi");

for(let i=0;i<students.length;i++){
    console.log(students[i]);
}

Output:

Rahul
Amit
Mahendra
Ravi


✅ Summary

Feature	Description
Array	Stores multiple values
Index	Starts from 0
push()	Add element at end
pop()	Remove last element
shift()	Remove first element
unshift()	Add first element
length	Returns number of elements

*/

/*
//1
let cars=["Saab","VOLVO","BMW"];
console.log(cars);
console.log(cars[2]); //BMW
*/

/*
//2
let arr=[10,20,30,40];
console.log(arr[3]); //40
console.log(arr[1]);
console.log(arr[0]);
console.log(arr[2]);
*/

/*
//3.diiferent type of data

let MyArray=[100,"WelCome",10.15, true];
console.log(MyArray);

O/P: [ 100, 'WelCome', 10.15, true ]
*/

/*
//store object in array

let person1={

    name:"Santosh",
    age:30
}
let person2={

    name:"Raj",
    age:35
}

let MyAaray=[person1,person2];
console.log(MyAaray);    // [ { name: 'Santosh', age: 30 }, { name: 'Raj', age: 35 } ] 
console.log(MyAaray[0]); //{ name: 'Santosh', age: 30 }
console.log(MyAaray[1]); //{ name: 'Raj', age: 35 }
console.log(MyAaray[3]); //undefined
*/

/*
//length
let fruits=["Banana","Apple","Orange","Mango",""];
console.log(fruits.length);
//5

//using for loop
for(let i=0;i<fruits.length;i++)
{
    console.log(fruits[i]);
}

//O/P:
Banana
Apple
Orange
Mango

//using for of loop
for(let ele of fruits)
{
    console.log(ele);
}
O/P:
Banana
Apple
Orange
Mango

//typeof
console.log(typeof fruits); //object

console.log(Array.isArray(fruits)); //true
*/

/*
//Array Methods

let fruits=["Banana","Apple","Orange","Mango",""];
console.log("Original:", fruits);

O/p:[ 'Banana', 'Apple', 'Orange', 'Mango', '' ]

/*
//toString --It converts array elements into a single string separated by commas.
console.log("toString", fruits.toString());

O/P: Banana,Apple,Orange,Mango,

//join()
console.log(fruits.join("**"));

O/P:Banana**Apple**Orange**Mango**


//pop()-- removing last element and return last element also

let fruits=["Banana","Apple","Orange","Mango"];
console.log("pop()", fruits.pop());
console.log(fruits);

O/P:[ 'Banana', 'Apple', 'Orange' ]

let fruits=["Banana","Apple","Orange","Mango"];
//push() //add element at last
console.log("push()", fruits.push("Grapes"));
console.log(fruits);

O/P: [ 'Banana', 'Apple', 'Orange', 'Mango', 'Grapes' ]

//shift()
//remove first element of the array.also return first element.
//as well as Shift() method shift the remaining array element s in the lower index of array.

let fruits=["Banana","Apple","Orange","Mango"];
console.log("shift(): ",fruits.shift());
console.log(fruits);

O/P: [ 'Apple', 'Orange', 'Mango' ]
*/

/*
//unshift() -- The unshift() method in JavaScript is used to add one or more elements to the 
// beginning (start) of an array.

let fruits=["Banana","Apple","Orange","Mango"];
console.log(fruits.unshift("lemon"))

//delete
delete fruits[1];

//concat -- joining,merging one or more array
let arr1=[10,20,30];
let arr2=["A","B","C"];
let arr3=["X","Y","Z"];
console.log(arr1.concat(arr2));
console.log(arr1.concat(arr2,arr3));

//slice()--to get piece/portion of the element
let slicefruitt=fruits.slice(1,4);
console.log(slicefruitt);

//reverse
let a=[10,20,30,40,50];
console.log(a.reverse());

//sort()--sort element
let fruits2=["Banana","Apple","Orange","Mango",""];
console.log(fruits2.sort()); //sort ascending order

O/P: [ '', 'Apple', 'Banana', 'Mango', 'Orange' ]
*/

/*
//Number sort()
let numbers=[5,12,8,130,44];
numbers.sort();
console.log(numbers.sort());
console.log(numbers);

numbers.sort(function(a,b){
    return a-b;
});
console.log(numbers);

----------------------------------------

const person={

    name:"santosh",
    age:25,
    city:"Solapur"
}

for(let key in person)
{
console.log(person[key])
}

O/P:
santosh
25
Solapur

#not work on object and only work on arrays,String,Map,Set

for(let values of person)
{
    console.log(person[values]);
}


*/
