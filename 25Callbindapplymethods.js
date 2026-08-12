/*

# Call() Bind) Apply() Methods:

call(), apply(), and bind() are methods used to control the value of this 
when calling a function. They are very important for function borrowing, reusing functions, and 
changing context.

1. call() Method

The call() method calls a function immediately and allows you to pass arguments one by one.

Syntax:

functionName.call(thisArg, arg1, arg2, arg3, ...)

thisArg → The object that should be used as this

arg1, arg2... → Arguments passed individually

Example 1: Basic Example

const person = {
  name: "Mahendra"
};

function greet(city, country) 
{
  console.log("Hello " + this.name + " from " + city + ", " + country);
}
greet.call(person, "Pune", "India");

Output: Hello Mahendra from Pune, India

Here:

this refers to person object

call() executes the function immediately.

# Example 2: Function Borrowing

const student1 = {
  name: "Rahul"
};
const student2 = {
  name: "Amit"
};
function display() {
  console.log(this.name);
}
display.call(student1);
display.call(student2);

Output:
Rahul
Amit

# 2. apply() Method

The apply() method is similar to call(), but the difference is that arguments are 
passed as an array.

Syntax:
functionName.apply(thisArg, [arg1, arg2, arg3])

thisArg → object reference

Arguments are passed inside array

Example

const person = {
  name: "Mahendra"
};

function greet(city, country) {
  console.log("Hello " + this.name + " from " + city + ", " + country);
}
greet.apply(person, ["Pune", "India"]);

Output: Hello Mahendra from Pune, India

Example: Using apply() with Math

const numbers = [5, 10, 15, 20];

let max = Math.max.apply(null, numbers);

console.log(max);

Output: 20

Here:

null means this is not used

numbers array is passed as arguments

# 3. bind() Method

The bind() method does NOT execute immediately.
It returns a new function with this bound to the given object.

Syntax

const newFunction = functionName.bind(thisArg, arg1, arg2)

Example 1

const person = {
  name: "Mahendra"
};

function greet() {
  console.log("Hello " + this.name);
}
const newFunc = greet.bind(person);

newFunc();

Output: Hello Mahendra

Example 2: With Arguments

const person = {
  name: "Mahendra"
};

function greet(city) {
  console.log(this.name + " lives in " + city);
}

const newFunc = greet.bind(person, "Pune");

newFunc();

Output: Mahendra lives in Pune

#Difference Between call, apply, bind

Feature	              call()	              apply()	                  bind()

Execution	            Immediately	          Immediately	              Returns new function
Arguments	            Passed individually	  Passed as array	          Passed individually
Return value	        Function result	      Function result	          New function
Use case	            Direct invocation	    Array arguments	          Event handlers, callbacks

Example Comparing All Three

const person = {
  name: "Mahendra"
};

function display(age, city) {
  console.log(this.name, age, city);
}

// call
display.call(person, 25, "Pune");

// apply
display.apply(person, [25, "Pune"]);

// bind
const newFunc = display.bind(person, 25, "Pune");
newFunc();

Output
Mahendra 25 Pune
Mahendra 25 Pune
Mahendra 25 Pune

# Real Use Case (Important)

Using bind() in Event Listeners

const person = {
  name: "Mahendra",
  greet: function() {
    console.log("Hello " + this.name);
  }
};

setTimeout(person.greet.bind(person), 2000);

Without bind(), this may refer to window/global object.

Key Points to Remember

✔ call() → arguments separately
✔ apply() → arguments in array
✔ bind() → returns new function

✔ call() and apply() execute immediately
✔ bind() executes later
-----------------------------------------

//Program:

let person1={
          first_name:"santosh",
          last_name:"Kumar",
}

let person2=
{
        first_name:"Anil",
        last_name:"Rathod"
};
function abc(city, country,state)
{
console.log (this.first_name + " " + this.last_name
+ " " + city + " " + country + " " + state );
}
abc.call(person1,"pune","India","MH");
abc.call(person2,"sangali","India","MH");

abc.apply(person1,["Nagpur","India","MH"]);
abc.apply(person2,["Mumbai","India","MH"]);

let f=abc.bind(person1,"Delhi","India","DL");
console.log(f);

console.log(typeof f);

f();//console.log(f());

console.log("----------------------------------------");

abc.bind(person1,"Delhi","India","DL 2")()

*/

