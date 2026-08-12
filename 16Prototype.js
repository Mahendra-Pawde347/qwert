/*

# Prototype

*Unique feature of JavaScript

*Prototype is an object that is associated with every function and
Object by default.

*If we want to add new properties at later stage to a function /class, we can 
take help of prototype.

*1. How Prototypes Work

Every JavaScript object has a built-in property called its prototype. This is 
itself an object. When you try to access a property or method on an object, 
JavaScript follows a specific search order:

1. It looks at the object itself.
2. If not found, it looks at the object's prototype.
3. If still not found, it looks at the prototype's prototype, and so on.
This sequence is known as the Prototype Chain.
*/

/*
//Example:1)

function student()
{
this.name="Raj"
this.gender="male"
}
stu1=new student();
console.log("stu1: ",stu1.name,stu1.gender)

stu1.age=35;
console.log("add age: ",stu1.name,stu1.gender,stu1.age)

stu2=new student();
console.log("stu2: ",stu2.name,stu2.gender,stu2.age)

O/P: Raj Male undefined

student.prototype.age=35;
console.log(stu1.name,stu1.gender,stu1.age)
console.log(stu2.name,stu2.gender,stu2.age)

output:
Raj male
Raj male 35
Raj male undefined
Raj male 35
Raj male 35
*/

/*
//Example:2)

class Employee
{
constructor(eid,name)
{
this.eid=eid;
this.name=name;
}
}
Employee.prototype.sal=50000;
Employee.prototype.display2=function()
{
console.log(emp2obj.eid,emp2obj.name,emp2obj.sal)
}
Employee.prototype.display=function()
{
console.log(emp1obj.eid,emp1obj.name,emp1obj.sal)
}
emp1obj=new Employee(101,"Raj");
emp1obj.display();
emp2obj=new Employee(102,"Santosh");
emp2obj.display2();

output:
101 Raj 50000
102 Santosh 50000
*/

/*
//Example:3)
function person()
{
this.firstName = "John";
this.lastName = "Doe"; 
this.age = 50;
}
const person1 = new person();
console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age); 
// Expected output: "John" "Doe" 50 

person.prototype.nationality = "English";
console.log(person1.nationality);
// Expected output: "English" 
person.prototype.fullName = function() {
return this.firstName + " " + this.lastName;
};
console.log(person1.fullName());
// Expected output: "John Doe" 
console.log(person1.hasOwnProperty("firstName"));
// Expected output: true
console.log(person1.hasOwnProperty("nationality"));
// Expected output: false 
console.log("firstName" in person1);
// Expected output: true
console.log("nationality" in person1);
// Expected output: true 
console.log(person1 instanceof person);
// Expected output: true
console.log(person1 instanceof Object);
// Expected output: true
console.log(Object.keys(person1));
// Expected output: ["firstName", "lastName", "age"] 

Output:
John
Doe
50
English
John Doe
true
false

*/

