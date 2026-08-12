/*
# Object in JavaScript (Detailed Explanation)

In JavaScript, Map is a built-in object used to store key–value pairs, similar to an object. 
But it has more powerful features than a normal object.

The Map was introduced in ECMAScript 2015.

1. What is a Map?

A Map is a collection of key–value pairs where:

Keys can be any datatype
Keys are unique
Order of elements is maintained

Provides many built-in methods for easy operations

Syntax
let map = new Map();

Example:

let student = new Map();

student.set("name", "Mahendra");
student.set("age", 25);
student.set("course", "JavaScript");

console.log(student);

Output: Map(3) {"name" => "Mahendra", "age" => 25, "course" => "JavaScript"}

# 2. Creating a Map

Method 1: Empty Map

let map = new Map();

Method 2: Map with values

let map = new Map([
  ["name", "Mahendra"],
  ["age", 25],
  ["city", "Pune"]
]);

o/p: Map(3) { 'name' => 'Mahendra', 'age' => '30', 'course' => 'Java' }

# 3. Map Methods

1. set()

Used to add elements to a map.

map.set(key, value);

Example:

let map = new Map();

map.set("name", "Mahendra");
map.set("age", 25);

console.log(map);

2. get()

Used to retrieve value using key.

map.get(key);

Example

console.log(map.get("name"));

Output: Mahendra

3. has()

Checks whether key exists or not.

map.has(key);

Example

console.log(map.has("age"));

Output: true

4. delete()

Removes a key-value pair.

map.delete(key);

Example:

map.delete("age");

5. clear()

Removes all elements from map.

map.clear();

6. size

Returns number of elements.

console.log(map.size);

Example Output: 3

4. Map with Different Key Types

Unlike objects, Map allows any datatype as key.

let map = new Map();

map.set(1, "Number Key");
map.set(true, "Boolean Key");
map.set({id:1}, "Object Key");

console.log(map);

#5. Iterating Map

Using for...of

let map = new Map([
  ["name","Mahendra"],
  ["age",25],
  ["city","Pune"]
]);

for(let [key,value] of map){
  console.log(key,value);
}

Output:

name Mahendra
age 25
city Pune

# Using forEach()

map.forEach((value,key)=>{
  console.log(key,value);
});

# 6. Map Iteration Methods

# keys()

Returns all keys.

for(let key of map.keys()){
 console.log(key);
}

# values()

Returns all values.

for(let value of map.values()){
 console.log(value);
}

# entries()

Returns key-value pairs.

for(let entry of map.entries()){
 console.log(entry);
}

Output:

["name","Mahendra"]
["age",25]
["city","Pune"]

# 7. Map vs Object

Feature	Map	Object

Key Types	Any datatype	Only string or symbol
Order	Maintains insertion order	Not guaranteed
Size	map.size	Object.keys().length
Iteration	Easy	More complex
Performance	Faster for large data	Slower

Example

let obj = {};
obj[1] = "Number";

let map = new Map();
map.set(1,"Number");

console.log(obj);
console.log(map);

# 8. Convert Map to Array

let map = new Map([
 ["name","Mahendra"],
 ["age",25]
]);

let arr = Array.from(map);
console.log(arr);

Output

[["name","Mahendra"],["age",25]]

# 9. Convert Object to Map

let obj = {
 name: "Mahendra",
 age: 25
};

let map = new Map(Object.entries(obj));
console.log(map);

# 10. Practical Example

let products = new Map();

products.set(101,"Laptop");
products.set(102,"Mobile");
products.set(103,"Tablet");

products.forEach((value,key)=>{
 console.log(key + " : " + value);
});

Output

101 : Laptop
102 : Mobile
103 : Tablet

# 11. Advantages of Map

✔ Keys can be any datatype
✔ Maintains insertion order
✔ Faster for large data
✔ Easy iteration
*/

