/*
# 1. Object in JavaScript

Definition

An object is a collection of key–value pairs.

Syntax

let objectName = {
    key1: value1,
    key2: value2
};

Example:

let student = {
    name: "Mahendra",
    age: 25,
    course: "JavaScript"
};
console.log(student.name);
console.log(student.age);

Output:

Mahendra
25

Here:

name, age, course → Properties

"Mahendra", 25, "JavaScript" → Values

2. Properties in JavaScript Objects
Definition

A property is a variable inside an object that stores data.

Syntax:
objectName.propertyName

OR

objectName["propertyName"]

Example:
let car = {
    brand: "Toyota",
    color: "Red",
    price: 1000000
};
console.log(car.brand);
console.log(car["color"]);

Output:
Toyota
Red

#Types of Property Access
1 Dot Notation
car.brand

2 Bracket Notation
car["brand"]

**Bracket notation is useful when the property name is dynamic.

Example:

let property = "color";
console.log(car[property]);

3. Methods in JavaScript Objects
Definition

A method is a function stored as a property of an object.

Syntax:

let objectName = {
    methodName: function() {
        // code
    }
};

Example
let person = {
    name: "Mahendra",
    age: 25,
    
    greet: function() {
        console.log("Hello");
    }
};
person.greet();

Output: Hello

4. Using this in Object Methods

this refers to the current object.

Example
let employee = {
    name: "Mahendra",
    salary: 50000,
    
    display: function() {
        console.log("Name: " + this.name);
        console.log("Salary: " + this.salary);
    }
};
employee.display();

Output:

Name: Mahendra
Salary: 50000

5. Complete Example (Properties + Methods)

let mobile = {
    brand: "Samsung",
    model: "Galaxy",
    price: 30000,

    showDetails: function() {
        console.log("Brand: " + this.brand);
        console.log("Model: " + this.model);
        console.log("Price: " + this.price);
    }
};
mobile.showDetails();

Output:

Brand: Samsung
Model: Galaxy
Price: 30000

6. Adding Properties to an Object

let student = {
    name: "Mahendra"
};
student.age = 25;
student.course = "JavaScript";

console.log(student);

O/P: { name: 'Mahendra', age: 25, course: 'JavaScript' }

7. Deleting Properties
let car = {
    brand: "Toyota",
    color: "Black"
};
delete car.color;

console.log(car);

8. Object with Arrow Function Method

let calculator = {
    add: (a,b) => {
        return a + b;
    }
};
console.log(calculator.add(10,5));

Output: 15

#Summary:

Concept	Description

Object	Collection of properties and methods
Property	Variable that stores data
Method	Function inside an object
Dot notation	Access property using object.property
Bracket notation	Access property using object["property"]

✅ Simple Example to Remember

let student = {
    name: "Mahendra",
    age: 25,

    greet: function(){
        console.log("Welcome " + this.name);
    }
};
student.greet();

Output: Welcome Mahendra

*/

/*
//1
let person={

    FirstName:"Raj",
    age:50
}
console.log(person["FirstName"]);
console.log(person["age"])
console.log(person.FirstName)
console.log(person.age)
*/

/*
//2
const car={
    make:'Toyota',
    model:'camry',
    year:2025,

    start:function()
{
console.log('Engine Started');
}
}

//Dot Notation
console.log(car.model);
console.log(car.year); //previous date
car.year=2026;   //modify year date
console.log(car.year); //2026
car.start(); //method call

//Bracket Notation

console.log(car['model']);
console.log(car['year']); //previous date
car.year=2027;   //modify year date
console.log(car['year']);
car.start(); //method call
*/

/*
//Example for Object leteral 2:

let person1={

    FirstName:"Santosh",
    LastName:"Patil",
    Age:50,
    Weight:60
};
console.log(person1["FirstName"]);
console.log(person1.LastName);
console.log(person1.Age);

//add new property in the existing Object
person1["Height"]=5.5;
console.log(person1["Height"]);
//or
person1.Height=5.6;
console.log(person1.Height)

//Update existing Property value
person1["Weight"]=65;
console.log(person1["Weight"]);

//Remove property from the Object
delete person1["age"];
console.log(person1["age"]); //undefined

//Read all values using for-in loop
//print only property name

//key print
for(let x in person1)
{
    console.log(x);
}

//values print
for(let y in person1)
{
    console.log(person1[y]);
}

//keys-values print
for(let xy in person1)
{
    console.log(xy+":"+person1[xy]);
}
*/

//Methods
let employee={

    empName:"Raj",
    empid:102,
    job:"Engineer",
    basicSalary:50000,

bonus:function()
{
    return this.basicSalary*0.10;
}

}
console.log(employee.empName);
console.log(employee.basicSalary);
console.log(employee.bonus());