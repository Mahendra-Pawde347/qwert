/*
1️⃣ What is JSON?

JSON (JavaScript Object Notation) is a lightweight data format used to store and exchange data 
between a server and a client.

It is:

Text-based
Easy to read
Language-independent

Widely used in APIs

Example JSON:

{
  "name": "Mahendra",
  "age": 30,
  "city": "Pune"
}

2️⃣ JSON vs JavaScript Object

      *JSON	                          *JavaScript Object
Data format	JavaScript                data structure
Keys must be in double quotes	        Quotes optional
Cannot contain functions	            Can contain functions
Used for data transfer	              Used in programming

JSON Example

{
 "name": "Mahendra",
 "age": 25
}

JavaScript Object Example

let person = {
 name: "Mahendra",
 age: 25
};

3️⃣ JSON Syntax Rules

Data is in key-value pairs
Keys must be in double quotes

Values must be:

String, Number, Object, Array, Boolean, Null

Data separated by comma

Example:

{
 "name": "Mahendra",
 "age": 25,
 "isEmployee": true
}

4️⃣ JSON Data Types

Data Type	Example

String	-  "name": "Mahendra"
Number	-  "age": 25
Boolean -  "active": true
Array	  -  "skills": ["JS","Java"]
Object	-  "address": {"city":"Pune"}
Null	  -  "data": null

Example:

{
 "name":"Mahendra",
 "age":30,
 "skills":["JavaScript","Playwright"],
 "married":true,
 "address":{
   "city":"Pune",
   "state":"Maharashtra"
 }
}

5️⃣ JSON in JavaScript

JavaScript uses JSON for API responses, configuration files, and data exchange.

Two main methods:

1️⃣ JSON.parse()
2️⃣ JSON.stringify()

6️⃣ JSON.parse()

Converts JSON string → JavaScript object

Example:

let data = '{"name":"Mahendra","age":30}';

let obj = JSON.parse(data);

console.log(obj.name);
console.log(obj.age);

Output

Mahendra
30

7️⃣ JSON.stringify()

Converts JavaScript object → JSON string

Example:

let person = {
 name: "Mahendra",
 age: 30
};

let jsonData = JSON.stringify(person);

console.log(jsonData);

Output

{"name":"Mahendra","age":30}

8️⃣ JSON Array Example
[
 {"name":"Mahendra","age":30},
 {"name":"Ravi","age":28},
 {"name":"Amit","age":32}
]

JavaScript example:

let users = [
 {name:"Mahendra",age:30},
 {name:"Ravi",age:28}
];

console.log(users[0].name);

9️⃣ JSON from API Example (Very Important for Playwright / Testing)

Example API response:

{
 "page":2,
 "data":[
  {"id":1,"name":"George"},
  {"id":2,"name":"Janet"}
 ]
}


Playwright Example:

const response = await request.get('https://reqres.in/api/users?page=2');

const data = await response.json();

console.log(data.page);
console.log(data.data[0].name);

🔟 JSON File Example

users.json

{
 "users":[
  {"name":"Mahendra","age":30},
  {"name":"Amit","age":28}
 ]
}

JavaScript Read Example:

const fs = require('fs');

let data = fs.readFileSync('users.json');

let users = JSON.parse(data);

console.log(users.users[0].name);

1️⃣1️⃣ Advantages of JSON

✔ Easy to read
✔ Lightweight
✔ Language independent
✔ Fast data transfer
✔ Used in REST APIs

1️⃣2️⃣ Real World Uses

JSON is used in:

🌐 APIs

📱 Web applications

🧪 Automation testing (Playwright / Selenium)

⚙ Configuration files

💾 Data storage

Example APIs:

https://reqres.in

https://jsonplaceholder.typicode.com

*/

let text = '{ "employees" : [' +
'{ "firstName":"John" , "lastName":"Doe" },' +
'{ "firstName":"Anna" , "lastName":"Smith" },' +
 '{ "firstName":"Peter" , "lastName":"Jones" } ]}';

 let obj = JSON.parse(text);
 console.log(obj.employees[0].firstName); //John
 console.log(obj.employees[0].lastName); //Doe
 console.log(obj.employees[1].firstName); 
 console.log(obj.employees[1].firstName); //Anna
 console.log(obj.employees[1].lastName); //Smith
 console.log(obj.employees[2].firstName); //Peter 
 console.log(obj.employees[2].lastName); //Jones
console.log(obj.employees.length); //3

 for(let i=0;i<obj.employees.length;i++)
 {
console.log(obj.employees[i].firstName+" "+obj.employees[i].lastName);
 }
 
 // John Doe
 // Anna Smith
 // Peter Jones 
 obj.employees.push({ "firstName":"Sara", 
"lastName":"Connor" });
 console.log(obj.employees.length); // 4
 console.log(obj.employees[3].firstName + " " +
obj.employees[3].lastName); // Sara Connor 
 for (let i = 0; i < obj.employees.length; i++) {
console.log(obj.employees[i].firstName + " " +
obj.employees[i].lastName);
 } 
 // John Doe
 // Anna Smith 
 // // Peter Jones 
 // Sara Connor
//-------------------------------

 const jsonString = '{"name": "Alice", "age": 25}';
// Convert string to object
const userObj = JSON.parse(jsonString);
console.log(userObj.name); // Output: Alice
// Convert object back to string
const newString = JSON.stringify(userObj);

/*
Method              Purpose                             Direction
JSON.parse()        Converts a JSON string              String
                    into a JavaScript object.           $\rightarrow$
                                                        Object                                          
                                                                                                        
JSON.stringify()    Converts a JavaScript               Object $\rightarrow$ String
                    object into a JSON string.

*/