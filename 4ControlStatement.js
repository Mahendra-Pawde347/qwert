/*
//1. If--else statement

let temp=25;

if(temp>30)
{
    console.log("Its hot")
}
else if(temp>20)
{
    console.log("its warm")  //its warm
}
else{
    console.log("its cool")
}
//-----------------------------
*/

/*
//Switch()

let day= 3;
switch(day)
{
    case 1: Monday 
    console.log("Monday");
break;
   case 2: Sunday
    console.log("Sunday")
break;
   case 3: "Tuesday"
   console.log("Tuesday");
break;
   case 4: "Wednesday"
   console.log("Wednesday");
break;
   case 5: "Thursday"
   console.log("Thursday");
break;
   case 6: "Friday"
   console.log("Friday");
break;
   case 7: "Saturday"
   console.log("Saturday")
   
   break;

default:

    console.log("default key");
}
/---------------------

let num = 2;

switch(num) {
  case 1:
    console.log("One");

  case 2:
    console.log("Two");
break;
  case 3:
    console.log("Three");

  default:
    console.log("Done");
}
    */

/*

//2.Loop Statement

//For...loop

for(let i=0;i<3;i++)
{
    console.log(i)
}
-----------------------    

//while...loop

let count=3;
while(count<0)
{
    console.log(count);
}

//do...while
let x=5;
do{
    console.log("condition run")
}while(x<4);


//for..in
let arr=[10,20,30,40,50];
for(let index in arr)
{
    console.log(arr[index]);
}

//for...of
let colors=['red','green','blue','orange'];
for(const color of colors)
{
    console.log(color);
}

*/

//jump statement

for(let i=1;i<=5;i++)
{
    if(i==3)
    {
        continue;
    }
    if(i==5)
    {
        break;
    }
    console.log(i)
}

/*

#1. for Loop

Used when you know how many times the loop should run.

Syntax
for(initialization; condition; increment/decrement){
   // code
}
Example
for(let i = 1; i <= 5; i++){
    console.log(i);
}
Output
1
2
3
4
5
Uses of for Loop
Repeat code fixed number of times
Array iteration using index
Counting numbers
Pattern programs

#2. do...while Loop
Used when the code must run at least one time.

Syntax
do{
   // code
}while(condition);
Example

let i = 1;
do{
    console.log(i);
    i++;
}while(i <= 5);

Output
1
2
3
4
5
Uses of do...while
Menu-driven programs
User input validation
Execute code minimum one time

#3. for...in Loop

Used to iterate over object properties (keys).

Syntax
for(key in object){
   // code
}
Example
const student = {
    name: "Mahendra",
    age: 25,
    city: "Pune"
};

for(let key in student){
    console.log(key, student[key]);
}
Output
name Mahendra
age 25
city Pune

#Uses of for...in

Loop through object properties
Access object keys and values
Useful for JSON objects

Avoid using for...in for arrays because it returns indexes.
---------------

#4. for...of Loop
Used to iterate over iterable values like arrays, strings, maps,
sets.

Syntax
for(variable of iterable){
   // code
}
Example
const fruits = ["Apple", "Mango", "Banana"];

for(let fruit of fruits){
    console.log(fruit);
}

Output:
Apple
Mango
Banana

#Uses of for...of

Iterate array values directly
Loop through strings
Works with Set and Map
Cleaner than traditional loop

#Difference Between Loops

Loop	        Mainly Used For     
for	            Fixed repetitions
do...while	    Run code at least once
for...in	    Object properties (keys)
for...of	    Array/string values

*/