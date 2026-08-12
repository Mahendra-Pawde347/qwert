/*

# Super keyword

the super keyword is used to access of call
functions of an objects parent(superclass)

class Animal
{ s  //typo(mistake)
 
 color(color1)
 {
 console.log(this.s) // access property 's'
 this.co=color1     // assign new property 'co'
 console.log(this.co)
 }
}
an=new Animal();
an.s=10         // dynamically add property 's'
an.color("Red") // call method
*/

/*
class Animal
{ 
 s=10
 color(color1)
 {
 console.log(this.s)
 this.co=color1
 console.log(this.co)
 }
}

class Dog extends Animal
{
 display()
 {
 this.eating();
 this.color("red");
 }
 eating()
 {
 this.s=500
 console.log("Bread")
 }
}
d=new Dog();
d.display();
*/

/*
class Animal
{
 constructor(color)
 {
 this.colour=color;
 }
 printcolor()
 {
 console.log(this.colour)
 }
}
class Dog extends Animal
{
 constructor()
 {
 super("Red");
 }
 display()
 {
 super.printcolor()
 //this.printcolor();
 this.eating();
 }
 eating()
 {
 console.log("Break")
 }
}
d=new Dog();
d.display()
*/


