/*
# SetObject

In JavaScript, the Set object is a built-in collection used to store unique values. 
It means duplicate values are not allowed. A Set can store any type of value such as 
numbers, strings, objects, arrays, etc.

# 1. What is Set in JavaScript

A Set is a collection of unique values where each value can occur only once.

Syntax
let setName = new Set();

Example
let numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(30);

console.log(numbers);

Output: Set(3) {10, 20, 30}

2. Creating a Set
1. Empty Set

let mySet = new Set();

# 2. Set with values

let mySet = new Set([1,2,3,4]);
console.log(mySet);

# 3. Set from Array

let arr = [10,20,20,30,40];
let unique = new Set(arr);
console.log(unique);

Output: Set(4) {10,20,30,40}

Duplicate 20 removed automatically.

# 3. Set Properties

size

Returns number of elements.

let set1 = new Set([1,2,3,4]);
console.log(set1.size);

Output: 4

# 4. Set Methods

1. add()

Adds new element to Set.

let set1 = new Set();
set1.add(10);
set1.add(20);
set1.add(30);

console.log(set1);

Output: Set(3) {10,20,30}

Duplicate values ignored

set1.add(20);
console.log(set1);

Output: Set(3) {10,20,30}

2. delete()

Removes element.

let set1 = new Set([10,20,30]);
set1.delete(20);
console.log(set1);

Output: Set(2) {10,30}

3. has()

Checks if value exists.

let set1 = new Set([10,20,30]);

console.log(set1.has(20));
console.log(set1.has(50));

Output:
true
false

4. clear()

Removes all elements.

let set1 = new Set([1,2,3]);
set1.clear();
console.log(set1);

Output: Set(0) {}

# 5. Iterating Set

1. for...of loop

let set1 = new Set([10,20,30]);

for(let value of set1){
    console.log(value);
}

Output:

10
20
30

2. forEach()

let set1 = new Set([1,2,3]);

set1.forEach(function(value){
    console.log(value);
});

Output:

1
2
3

# 6. Convert Set to Array

let set1 = new Set([10,20,30]);

let arr = [...set1];

console.log(arr);

Output: [10,20,30]

# 7. Remove Duplicate from Array

Very common interview question.

let numbers = [1,2,2,3,4,4,5];
let unique = [...new Set(numbers)];
//console.log(new Set(duplicate));
console.log(unique);

Output: [1,2,3,4,5]

#8. Set with Objects

let obj1 = {name:"Ram"};
let obj2 = {name:"Shyam"};

let set1 = new Set();

set1.add(obj1);
set1.add(obj2);

console.log(set1);


Objects are stored as references.

# 9. WeakSet

Similar to Set but with limitations.

let weak = new WeakSet();

let obj = {name:"JavaScript"};

weak.add(obj);

Limitations:

Only objects allowed
Not iterable
No size property

# 10. Difference Between Array and Set

Feature	                Array	                Set

Duplicate values	    Allowed	            Not allowed
Index	                Yes	                No
Order	                Yes	                Yes
Size property	        length	            size

# 11. Real Life Example

Unique Student Names

let students = new Set();

students.add("Amit");
students.add("Rahul");
students.add("Amit");
console.log(students);

Output: Set(2) {'Amit','Rahul'}

Duplicate Amit removed.

# 12. Advantages of Set

✔ Stores unique values
✔ Faster lookup than arrays
✔ Easy to remove duplicates
✔ Supports any data type

*/