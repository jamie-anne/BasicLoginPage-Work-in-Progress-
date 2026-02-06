/*
MATH
Math.max(a, b, c, …) → Returns the largest number
console.log(Math.max(3, 9, 7)); // 9

Math.min(a, b, c, …) → Returns the smallest number
console.log(Math.min(3, 9, 7)); // 3

Math.round(x) → Rounds to nearest integer
console.log(Math.round(4.6)); // 5

Math.floor(x) → Rounds down
console.log(Math.floor(4.9)); // 4

Math.ceil(x) → Rounds up
console.log(Math.ceil(4.1)); // 5

Math.random() → Random number between 0 and 1
console.log(Math.random()); // e.g., 0.472
*/


/*
STRING
.length → Finds string length
let name = "Jamie";
console.log(name.length); // 5

.toUpperCase()
console.log("hello".toUpperCase()); // HELLO

.toLowerCase()
console.log("HELLO".toLowerCase()); // hello

.slice(start, end) → Extracts part of a string
console.log("JavaScript".slice(0, 4)); // Java

.replace("old", "new")
console.log("I love cats".replace("cats", "dogs")); // I love dogs
*/

/*
NUMBER
Number("123") → Converts string to number
console.log(Number("123")); // 123

parseInt("10px") → Extracts integer
console.log(parseInt("10px")); // 10

parseFloat("3.14") → Extracts decimal
console.log(parseFloat("3.14")); // 3.14
*/

/*
ARRAY
.push(x) → Adds element
let arr = [1, 2];
arr.push(3);
console.log(arr); // [1, 2, 3]

.pop() → Removes last element
arr.pop();
console.log(arr); // [1, 2]

.shift() → Removes first element
let nums = [10, 20, 30];
nums.shift();
console.log(nums); // [20, 30]

.unshift(x) → Adds at the start
nums.unshift(5);
console.log(nums); // [5, 20, 30]

.sort()
let letters = ["b", "a", "c"];
letters.sort();
console.log(letters); // ["a", "b", "c"]

.includes(x) → Checks if value exists
console.log([1, 2, 3].includes(2)); // true
*/

/*
DATE
new Date() → Current date & time
let d = new Date();
console.log(d);

.getFullYear()
console.log(d.getFullYear()); // e.g., 2025

.getMonth() (0 = January)
console.log(d.getMonth()); // e.g., 7 for August

.getDate() → Day of the month
console.log(d.getDate());
*/

/*
JSON
JSON.stringify(object) → Object → String
let obj = {name: "Jamie", age: 20};
console.log(JSON.stringify(obj)); // '{"name":"Jamie","age":20}'

JSON.parse(string) → String → Object
let text = '{"name":"Jamie","age":20}';
console.log(JSON.parse(text).name); // Jamie
*/