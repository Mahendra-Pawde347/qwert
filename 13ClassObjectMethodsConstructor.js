/*

#Class, Object, Methods & Constructor

*Class is a logical entity which contains variables and methods.
*Class is not a real world entity.

*Object is a physical entity and instance of a class.
*It is a real world entity.

*Methods contains statements. Sometimes method can accept arguments.
*Class also contain constructor.

*Constructor will be called when you create object for the class.

#b = 0 means:

#b →  private field (variable)
= 0 → its initial value is 0
 
It can only be used inside a class.
*/

/*
//Example: 1

class Car
{
#b=0;
constructor(brand,color,amt) // The constructor initializes the object's properties
{
this.brand = brand;
this.color = color;
this.#b=amt;
console.log(this.#b);
}
drive() // A method (function) inside the class
 {
console.log(`${this.brand} is driving!`);
}
color1()
{
console.log(`${this.color} is the color name.`);
}
}
// Creating an "instance" of the class
const myCar = new Car("Tesla","Red",2000);
myCar.drive(); // Output: Tesla is driving!
myCar.color1(); // Output: Red is the color name.
*/

//Example: 2)

class pqr{
 
    a="rahul";
    b='z'

    display1()
    {
        console.log(this.a);
        console.log(this.b);
    }
}
let p=new pqr();
p.display1();
console.log("************");

p.a=100;
p.b=true
p.display1();
console.log("************");

p.a=undefined;
p.b=null;
p.display1();