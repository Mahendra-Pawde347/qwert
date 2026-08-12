/*
Variable- variable are container for storing data value

variables are- var,const,let

var- 
can be redeclared and reinitialised any number of times.
var is legacy keyword.
function scope.
*/

/*
var x;
console.log(x); //undefined
x=10;
console.log(x); //10  //reinitialised

var x=300; //re-declared
console.log(x); //300 //take current value 
*/


//let- not redeclared but reinitiazed,block scope

let a=100;  
console.log(a); //100
let b=200;
console.log(b); //200
b=300;              //reinitialised
console.log(b); //300 

//let a=400; //not allowed // not redeclared
//let b=500; //not allowed


/*
const x=3.14;
console.log(x); //3.14
x=46; // not re-declared
console.log(x); //TypeError: Assignment to constant variable.


Redeclaration:

❌ Not allowed

const x = 10;
const x = 20; // Error: Identifier 'x' has already been declared

🔹 Reinitialization (Reassignment):

❌ Not allowed

const y = 5;
y = 15; // Error: Assignment to constant variable

*/