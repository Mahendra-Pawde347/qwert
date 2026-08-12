/*
# String
 
They are immutable, meaning once a string is created,
it cannot be changed; you can only create a new string based on it.

Three Ways to Define Strings
1. Single Quotes: 'Hello'
2. Double Quotes: "Hello"
3. Template Literals: `Hello` (These allow for multi-line strings and "interpolation")

1. What is a String?

A string is a sequence of characters enclosed in quotes.

Syntax
let str1 = "Hello";
let str2 = 'JavaScript';
let str3 = `Welcome`;

JavaScript supports three types of quotes:

Double quotes " "
Single quotes ' '
Backticks ` ` (Template literals)

# 2. Example of String

let name = "Mahendra";
let city = 'Pune';

console.log(name);
console.log(city);

Output:

Mahendra
Pune

# 3. String Properties

1. length

Returns the number of characters in a string.

let text = "JavaScript";
console.log(text.length);

Output: 10

# 4. Accessing Characters in String

Using Index Number

Index always starts from 0.

let text = "Hello";

console.log(text[0]); 
console.log(text[1]);

Output

H
e

# 5. String Methods (Important)

1. toUpperCase()

Converts string to uppercase.

let text = "javascript";
console.log(text.toUpperCase());

Output: JAVASCRIPT

2. toLowerCase()

Converts string to lowercase.

let text = "HELLO";
console.log(text.toLowerCase());

Output: hello

3. trim()

Removes extra spaces from start and end.

let text = "   Hello   ";
console.log(text.trim()); //Hello

4. slice()

Extracts part of a string.

let text = "JavaScript";
console.log(text.slice(0,4)); //Java

Output: Java

5. substring()

let text = "Programming";
console.log(text.substring(0,6)); //Progra

Output: Progra

6. replace()

Replace a word in string.

let text = "I like Java";
console.log(text.replace("Java","JavaScript"));

Output: I like JavaScript

7. includes()

Checks if a word exists in string.

let text = "Hello JavaScript";
console.log(text.includes("JavaScript"));

Output: true

8. split()

Converts string into array.

let text = "apple,banana,mango";
console.log(text.split(","));

Output: ["apple","banana","mango"]

6. Template Strings (Backticks)

Template literals allow embedding variables inside string.

let name = "Mahendra";
let age = 25;

console.log(`My name is ${name} and I am ${age} years old`);

Output: My name is Mahendra and I am 25 years old

7. String Concatenation

Joining two strings.

Using +
let firstName = "Mahendra";
let lastName = "Pawde";

let fullName = firstName + " " + lastName;

console.log(fullName);

Output: Mahendra Pawde

8. Escape Characters

Used to insert special characters.

Example:

let text = "I am \"Mahendra\" ";
console.log(text);

Output: I am "Mahendra"

Common escape characters:

Escape	Meaning
\"	Double quote
\'	Single quote
\\	Backslash
\n	New line
\t	Tab

9. Multiline String

Using backticks.

let text = `Hello
Welcome to
JavaScript`;

console.log(text);

Output:
Hello
Welcome to
JavaScript

✅ Summary

Feature	Description:

String	Sequence of characters
Quotes	" " ' ' ` `
Property	length
Methods	slice(), replace(), split(), trim(), includes()
Template literal	${variable}

let name="Alice";
let greeting=`Hello, ${name} !`;
console.log(greeting);

output: Hello, Alice !
 
*/

