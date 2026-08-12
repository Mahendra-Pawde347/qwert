/*

# OOP Inheritance:

Inheritance is the mechanism where a ‘child’ class automatically gain access to
Everything in a ‘parent’ class.

A------(variables,methods) <---------- (base/super/parent class)
B-----(variables,methods) <-------------(derived/sub/child class)

# Types of Inheritance:

1)Single Inheritance
 A(Parent class)-------------------------> B(child class)
 
2)Multilevel Inheritance
 A------------>B------------->C 

 3)Hierarchical inheritance
 A(B)
 
 B(derived) C D E F

 4)Multiple Inheritance
 A(Parent) B C D
 
 F(child class)
 JS not support it

 5)Hybrid Inheritance
 JS not support it
=========================
*/

/*
//Single inheritance

class A{

    a=100;

    display(){

        console.log(this.a);
    }
}

class B extends A{

    b=200;

    show(){
        console.log(this.b);
    }
}
let b=new B();
b.display();
b.show();

*/

/*
//Multilevel inheritance

class A{
    
    a=100;

    display(){
        console.log(this.a);
    }
}

class B extends A{

    b=200;

    show(){
console.log(this.b);

    }
}

class C extends B{

    c=300;

    show1(){

        console.log(this.c);
    }
}
let c1=new C();
c1.display();
c1.show();
c1.show1();
*/

/*
//Hierarchical Inritance

class Loan
{
 Payment()
 {
 console.log("Payment method executed")
 }
}

class PersonalLoan extends Loan
{
 salary()
 {
 console.log("salary method") 
 }
}

class HomeLoan extends Loan
{
 property()
 {
 console.log("property method");
 }
}

class VehicleLoan extends Loan
{
 Vehicle()
 {
 console.log("Vehicle method");
 }
}

console.log("***********");
p=new PersonalLoan();
p.Payment();
p.salary();
console.log("***********");

h=new HomeLoan();
h.Payment();
h.property();
console.log("***********");

v=new VehicleLoan();
v.Payment();
v.Vehicle();
console.log("***********");

*/

/*

class abc
{
 show()
 {
 console.log("default");
 }
 show(a)
 {
 console.log(a)
 }
 show(a,b)
 {
 console.log(a,b)
 }
 show(a,b,c)
 {
 console.log(a,b,c)
 }
}
a1=new abc();
a1.show(1);
*/

/*

//method overloading indirectly

class Over_loading
{
 constructor()
 {
 console.log("constructor executed");
 }
 display(a,b,c)
 {
 if(a===undefined && b===undefined && c===undefined)
 {
 console.log("This is default method.");
 }
 else if(b===undefined && c===undefined)
 {
 console.log(a);//10
 }
 else if(c===undefined)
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
//Method overridding:
class Bank
{
 roi()
 {
 return 0;
 }
}
class SBI extends Bank
{
 roi()
 {
 return 8.5;
 } 
}

class Axis extends Bank
{
 roi()
 {
 return 11.5;
 } 
}

class ICICI extends Bank
{
 roi()
 {
 return 13.5;
 } 
}
s=new SBI();
console.log(s.roi());//8.5
a=new Axis();
console.log(a.roi());//11.5
i=new ICICI();
console.log(i.roi());//13.5
*/


