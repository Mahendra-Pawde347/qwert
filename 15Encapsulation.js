/*
# Encapsulation

In simple words:
👉 Encapsulation = Data + Methods together + Data hiding

1. Definition

Encapsulation means wrapping properties(data) and methods(functions) inside a class or object, 
and controlling access to them.

Benefits:

Data protection
Better code organization
Easy maintenance
Controlled access to data
*/

/*
//2. Encapsulation Using Class (Basic Example)

class person{

    constructor(name,age)
    {
        this.name=name;
        this.age=age
    }
greet()
{
console.log("My name is: ",this.name)
console.log("My age is: ", this.age)
    }

}
const p1=new person("Mahendra", 25)
p1.greet();

Here:

name and age → properties or data

greet() → method or function
Both are encapsulated inside the class.

*/

/*

//3. Data Hiding in Encapsulation

//JavaScript allows private variables by using #.

class BankAccount {

  #balance = 0; // private variable

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
} 
const acc = new BankAccount();
acc.deposit(1000);
console.log(acc.getBalance());
*/

/*
//4. Encapsulation Using Getter and Setter

// Getters and setters control how properties are accessed or modified.

class Student {

  constructor(name) {
    this._name = name;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
}
const s1 = new Student("Rahul");
console.log(s1.name);
s1.name = "Amit";
console.log(s1.name);

// Rahul
Amit

Here:
get → used to read value
set → used to update value
*/

/*

//6. Real Life Example of Encapsulation

class Account {

  #balance = 1000;

  withdraw(amount) {
    if(amount <= this.#balance){
      this.#balance -= amount;
    }
  }
  getBalance(){
    return this.#balance;
  }
}
*/

/*
class User
{
#age;

set age(value) 
{
if (value < 0) 
{
console.error("Age cannot be negative.");
return;
}
this.#age = value;
}
get age() 
{
return `${this.#age} years old`
}
}
let user = new User();
user.age=20
console.log(user.age);
*/

/*
//Example 5)

class BankAccount 
{
// Private field
#balance = 0;
constructor(customerName) {
this.customerName = customerName;
}
deposit(amount) {
if (amount > 0) {
this.#balance += amount;
console.log(`Deposited ${amount}. New balance: 
${this.#balance}`);
}
}
getBalance() {
return `Your balance is $${this.#balance}`;
}
}
const myAccount = new BankAccount("Alice");
myAccount.deposit(100);
console.log(myAccount.getBalance());// "Your balance is 
$100"
// console.log(myAccount.#balance); 
// Error: Private field '#balance' must be declared in an 
enclosing class
Output:
Deposited 100. New balance: 100
Your balance is $100

*/

/*
//Program:5)
function createCounter()
{
count = 0; // Private variable
return {
increment: function()
{
count++;
},
getCount: function() 
{
return count;
}
};
}
const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.getCount());
//console.log(counter.count); // undefined (cannot access 
directly)
Output:
undefined
1
*/