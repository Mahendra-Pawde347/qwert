/*
# map method:

The map method is used to creating new array from an exiting one, applying
function to each one of the elements of the first array.

syntax: var new_array=old_array.map
 (function callback(elements,index,array)
{
//return value of array
}

*/
/*
//ex 1:

let a=[10,20,30,40,50];
console.log(a);

let a1=a.map((element)=>element*5);
console.log(a1);

*/

/*
//ex 2
let b=function multi(){
x=100;
y=200

m=x*y;

return m;
}
let res=b();
console.log(res);
*/

/*
//Ex 3:
let c= function cc(){

x=10;
y=20;

m=x*y;
console.log(m);
}
c();
*/

/*
//Ex 4
let d=((a,b)=>(10*20))
console.log(d());
*/

/*
//ex:5
let d=((a,b)=>(a*b))
console.log(5*2);
*/

/*
//ex 6
let str=["Raj","Ravi","jivan","Vijayalaxmi"];
console.log(str)
let new_str=str.map((e)=>{(e+" : Automation Engineer A +")});
console.log(new_str);
*/

//ex 7

let ac=function cc(){

    console.log("Hello");
}
ac();

let ac1=(()=>
{
console.log("hello javaScript")
}
);
ac1();
//-------------------

let arr=[1,6,3,5,301,300]
console.log(arr.sort())
let sort_ascending=arr.sort((a,b)=>a-b);
console.log(sort_ascending);
console.log(sort_ascending.reverse());
console.log(sort_ascending.reverse());
console.log(sort_ascending)

let rev=sort_ascending.map((a,b)=>a-b)
console.log("new array is: ",rev)
let rev1=rev.sort((x,y)=>y-x)
console.log("new rev_1 array is: ",rev1)
//-------------------------------------------

let num=[20,40,50,60,70];
console.log(num);
let m=num.map((a)=>a+2);
console.log(m)
console.log(num);
let n=num.map(function aaa(a1)
{
console.log(a1);
return a1*3;//60
}
)
console.log("Array multiplying by 3:" ,n)
console.log("******************************************")
//-----------------------

console.log(num);
console.log("******************************************")
let n1=num.sort(function aaa(a1,b1)
{
console.log("a1 is: ",a1 ,"b1 is: ",b1);
return b1-a1;
}
)
console.log("Array after subtraction :" ,n1)
console.log("******************************************")