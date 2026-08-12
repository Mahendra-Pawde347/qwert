/*

# OOP Static Keyword

the static keyword defines methods or properties that belong to 
the class itself rather than to any specific object (instance) created from that 
class.
Class--------(methods, variables) -------------------- (obj1,obj2,obj3,……. )
We can create multiple objects to a class. Every object is an independent.
Object occupy own memory. It contains separate copy of variable and method.
e.g. let a=10;
in object1 a=10
in object2 a=10
in object3 a=10
every object occupy separate memory to every variable and I want to change
value of a at object level. It affect only on that place not effect on other place.
To perform this we use static keyword.

Static keyword create separate memory to every variable or method which 
is static.
We can access static variable and method using class name. Not need to create 
object.
*/

/*
//Example:1)

class Test{

    static a=10;
    b=20;

    static m1(){
        console.log("This is m1 static methods....")
    }

    m2(){
console.log("This is m2 non-static method....")
    }
}
console.log(Test.a);  //10
console.log(Test.m1()); //  This is m1 static methods....

//console.log(Test.m2());
//console.log(Test.b);

Test.a=1000;
console.log(Test.a);

let t=new Test();
console.log(t.b);
console.log(t.m2());

Test.a=890;
console.log(Test.a);

output:
10
This is m1 static methods....
undefined
1000
20
This is m2 non-static method
undefined
890
*/

/*
//Example 2)

class test1
{
static a=10;
b=20; 

static m1()
{
console.log("This is m1 static method......");
} 
m2()
{
console.log("This is non static method m2")
}
}
console.log(test1.a)
//console.log(test1.b)
test1.m1();
//test1.m2();

let t2=new test1();
console.log(t2.b);
t2.m2();
test1.a=500;
console.log(test1.a)
//console.log(t2.a)//undefined
t2.b=600;
console.log(t2.b)

let t3=new test1();
console.log(t3.b)//20
t3.b=50;
console.log(t3.b)//50
console.log(t2.b)//600

output:
10
This is m1 static method......
20
This is non static method m2
500
600
20
50
600
*/
