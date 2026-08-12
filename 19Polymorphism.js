/*
# Polymorphism:

poly=many
morph=forms

one name many forms
polymorphism: many forms

It is a ability to create a variable,
a function or an object that has more than one form.
===================================================================

class shape
{
 draw()
 {
 return "I am in genric shape";
 }
}

class square extends shape
{
 draw()
 {
 return "I am squre";
 }
}

class circle extends shape
{
 draw()
 {
 return "I am circle";
 }
}
let s=new shape();
console.log(s.draw());
s=new square();
console.log(s.draw());
s=new circle();
console.log(s.draw());

output
I am in genric shape
I am squre
I am circle

*/

/*
//Example: 2

class Animal {

makeSound() {
    console.log("The animal makes a sound");
  }
}

class Dog extends Animal {
  makeSound() {
    console.log("The dog barks: Woof! Woof!");
  }
}

class Cat extends Animal {
  makeSound() {
    console.log("The cat meows: Meow!");
  }
}
const pets = [new Dog(), new Cat(), new Animal()];
console.log(pets);

pets.forEach(pet => pet.makeSound());

console.log("----------------");

output:
The dog barks: Woof! Woof!
The cat meows: Meow!
The animal makes a sound
----------------

// Polymorphism in action
for (let i = 0; i < pets.length; i++) {
  pets[i].makeSound();
}
*/

/*
//Example:3

class Over_loading
{
 constructor()
 {
 console.log("constructor executed");
 }
 display(a,b,c)
 {
 if(arguments.length==0)
 {
 console.log("This is default method.");
 }
 else if(arguments.length==1)
 {
 console.log(a);
 }
 else if(arguments.length==2)
 {
 console.log(a,b);
 }
 else
 {
 console.log(a,b,c); 
 }
 } 
}
o=new Over_loading();
o.display();
o.display(10);
o.display(101,'Raj');
o.display(102,"Santosh","Solapur");
*/

/*
Ex:4

class Over_loading
{
constructor()
{
console.log("constructor executed");
}
display(a,b,c)
{
if(arguments.length==0)
{
console.log("This is default method.");
}
else if(arguments.length==1)
{
console.log(a);
}
else if(arguments.length==2)
{
console.log(a,b);
}
else
{
console.log(a,b,c); 
}
} 
}
o=new Over_loading();
o.display();
o.display(10);
o.display(101,'Raj');
o.display(102,"Santosh","Solapur");

output:
constructor executed
This is default method.
10
101 Raj
102 Santosh Solapur
*/

/*
Example:05 

1. Method Overloading in JavaScript
Definition

Method Overloading means creating multiple methods with the same name but different parameters.

⚠️ Important:
JavaScript does NOT support true method overloading like Java or C++.
If you create multiple methods with the same name, the last method overrides the previous one.

So in JavaScript we simulate overloading using:

arguments object

arguments.length

default parameters

rest parameters (...args)

Example 1: Method Overloading using arguments.length

class Calculator {
  add(a, b, c) {
    if (arguments.length === 1) {
      return a;
    }
    else if (arguments.length === 2) {
      return a + b;
    }
    else if (arguments.length === 3) {
      return a + b + c;
    }
  }
}

const obj = new Calculator();

console.log(obj.add(10));        // 10
console.log(obj.add(10, 20));    // 30
console.log(obj.add(10, 20, 30));// 60


Here same method name add() behaves differently depending on number of parameters.

Example 2: Overloading using Rest Parameters
class Sum {
  add(...numbers) {
    let total = 0;

    for (let num of numbers) {
      total += num;
    }

    console.log(total);
  }
}

const s = new Sum();

s.add(10);
s.add(10, 20);
s.add(10, 20, 30, 40);


Output

10
30
100

Example 3: Overloading using Type Checking
function display(a) {
  if (typeof a === "number") {
    console.log("Number:", a);
  } 
  else if (typeof a === "string") {
    console.log("String:", a);
  }
}

display(10);
display("Hello");

2. Method Overriding in JavaScript
Definition

Method Overriding means a child class provides its own implementation of a method that already
exists in the parent class.

This is used in Inheritance.

Example 1: Basic Method Overriding

class Animal {
  makeSound() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  makeSound() {
    console.log("Dog barks");
  }
}
const d = new Dog();
d.makeSound();

Output: Dog barks

Here:

makeSound() in Dog class overrides makeSound() in Animal class.

Example 2: Overriding with super

super is used to call the parent class method.

class Animal {
  makeSound() {
    console.log("Animal makes sound");
  }
}

class Cat extends Animal {
  makeSound() {
    super.makeSound();
    console.log("Cat meows");
  }
}

const c = new Cat();
c.makeSound();

Output:

Animal makes sound
Cat meows

3. Polymorphism using Overriding

class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Cat meows");
  }
}

const pets = [new Dog(), new Cat(), new Animal()];

pets.forEach(pet => pet.sound());

Output

Dog barks
Cat meows
Animal sound

This is runtime polymorphism.

# 4. Difference Between Overloading and Overriding

Feature	Overloading	Overriding

Definition	Same method name with different parameters	Child class redefines parent method
Inheritance	Not required	Required
JavaScript Support	Not directly supported	Fully supported
When happens	Compile-time concept	Runtime concept
Example	add(a), add(a,b)	Parent display() overridden in child

5. Simple Real-Life Example

Overloading:

A phone call button:
Call 1 person
Call multiple people
Same action different inputs.

Overriding:

A vehicle horn:
Car horn sound
Bike horn sound
Truck horn sound

Same function different behavior.

✅ Summary

Overloading:

Same method name
Different parameters
Simulated in JavaScript

Overriding:

Same method name
Parent method replaced by child method
Achieved using inheritance

*/