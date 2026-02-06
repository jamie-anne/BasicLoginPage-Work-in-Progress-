
// window.alert("Hi");

/*
let na ="jamie";
let age = 18;
let address= "San Lorenzo";

console.log("I am", na);
console.log("I'm",age,"years old");
console.log("I live in", address);

document.getElementById("wal").innerHTML="I'm "+age+"years old";
document.getElementById("wall").innerHTML="I live in"+address;


let namee;
document.getElementById("mybutton").onclick= function(){
    namee = document.getElementById("mytext").value;
    console.log(namee);
    document.getElementById("label").innerHTML ="Hello "+ namee;
}


let point = 0;
document.getElementById("lb").onclick=function(){
point+=1;
console.log(point);
document.getElementById("left").innerHTML=point;

document.getElementById("lbm").onclick=function(){
point-=1;
console.log(point);
document.getElementById("left").innerHTML=point;
}
}

let points = 0;
document.getElementById("rb").onclick=function(){
points+=1;
console.log(points);
document.getElementById("right").innerHTML=points;

document.getElementById("rbm").onclick=function(){
points-=1;
console.log(points);
document.getElementById("right").innerHTML=points;
}
}

document.getElementById("reset").onclick=function(){
point = 0;
points = 0;
document.getElementById("right").innerHTML=point;
document.getElementById("left").innerHTML=points;
}


let age = window.prompt("How old are you?");
age=Number(age);
age +=1;
console.log(age, typeof age);



document.getElementById("subButton").onclick=function(){
const check = document.getElementById("check");

if(check.checked){
   console.log("You are subscribed");  
   window.alert("You are subscribed");
}else{
    console.log("You are not subscribed");
    window.alert("You are not subscribed");
}
}

document.getElementById("payButton").onclick=function(){
    const visa = document.getElementById("visa");
    const master = document.getElementById("master");
    const paypal = document.getElementById("paypal");

    if(visa.checked){
        console.log("You have selected Visa");
        window.alert("You have selected Visa");
    } else if(master.checked){
        console.log("You have selected MasterCard");
        window.alert("You have selected MasterCard");
    } else if(paypal.checked){
        console.log("You have selected PayPal");
        window.alert("You have selected PayPal");
    } else {
        console.log("No payment method selected");
        window.alert("No payment method selected");
    }   
}


start();

function start(){
    let name ="Jamie's favorite";
    let number = 13;
    colors(name, number);
}

function colors(name,number){
console.log("red");
console.log("blue",name);
console.log("green");
console.log("orange");
console.log("violet",number);
console.log("pink");
}


let fn,sn,sum;
fn = window.prompt("Enter first number: ");
sn = window.prompt("Enter second number: ");
sum =getSums(fn , sn); 
// Number (fn) + Number (sn)

console.log("The sum is: ", sum);

function getSums (fn, sn){
fn = Number (fn);
sn = Number (sn);
return result = fn + sn;
}


let grade = 67;
grade >= 75 ? console.log("You Passed!") : console.log("You Failed!") ;


let name = "Jamie Anne" ;
let age = 18 ;
let dream = "Software Engineer" ;

let text =
`Hello World! I am ${name}<br>
I'm ${age} years old <br>
My dream is to be a ${dream}`;

document.getElementById("simpleText").innerHTML = text;

let myNum =1000000;
//myNum = myNum.toLocaleString("en-US");
myNum = myNum.toLocaleString("en-US", {style: "currency" , currency: "USD"});
console.log(myNum);


const answer = Math.floor(Math.random() * 10 + 1);
let guesss = 0;

document.getElementById("submitButton").onclick = function(){
let guess = document.getElementById("userGuess").value;
guesss ++;

if(guess == answer){
    alert(`You are correct, it took you ${guesss} attempts!`)
}else if(guess < answer){
    alert("Too small");
}else{
    alert("Too big!")
}

}



let fn,sn,operator,sum,difference,product, quotient;
fn = window.prompt("Enter first number: ");
operator = window.prompt("Enter operator (+, -, *, /): ");  
sn = window.prompt("Enter second number: ");

if (operator === "+") {
  sum = Number(fn) +  Number(sn);
  console.log("The sum is: ", sum);
}
else if (operator === "-") {
  difference = Number(fn) -  Number(sn);
  console.log("The difference is: ", difference);
}       
else if (operator === "*") {
  product = Number(fn) *  Number(sn);
  console.log("The product is: ", product);
}
else if (operator === "/") {
    quotient = Number(fn) /  Number(sn);
    console.log("The quotient is: ", quotient);
}
else{
    console.log("Invalid operator");   
}
   

//FIND THE LARGEST 
/*
function findLargest(a,b,c){
    let largest = Math.max(a, b, c);
    return "The largest number is " + largest;
}
document.getElementById("myName").innerHTML = findLargest(12,45,32);
*/

//ARRAY
/*
let person = {name: "Jamie", age: 20, city: "Manila"};
for (let key in person) {
    console.log(key + ": " + person[key]);
}
*/

//COUNT EVENS
/*
function countEvens(arr) {
            let counts = 0;
            for (let num of arr) {   
                if (num % 2 === 0) {
                    counts++;
                }
            }
            return counts;
        }

        let result = countEvens([1, 2, 3, 4, 6, 9, 12]);
        document.getElementById("keyValue").innerHTML = "Output: " + result;
         */

// GREETING FUNCTION
/*
    function greet(name){
        return "Hello " + name;
    }

    document.getElementById("greet_name").innerHTML = greet("Jamie");  
*/

// - - - - - 8-28-2025 - - - - - 
// SQUARE A NUMBER
/*
function square(numm){
    let result = Number(numm) * Number(numm);
    return "The square of a number "+ numm + " is " + result;
}

let num = window.prompt("Enter a number: ");
document.getElementById("practice").innerHTML = square(num);
*/

//FIND THE MAXIMUM NUMBER
/*
function findMax(a,b,c){
    let max = Math.max(a,b,c);
    return "The maximum number is " + max;
}

document.getElementById("practice").innerHTML = findMax(12,45,32);
*/

//SUM OF NUMBERS
/*
function sum(numm){
    let i = 0, total = 0;
    while (i <= numm){
        total += i;
        i+=1;
        console.log(total);
    }
    return "The sum is " + total;
}
let num = window.prompt("Enter a number: ");
document.getElementById("practice").innerHTML = sum(num)
*/

//FACTORIAL OF A NUMBER
/*
function factorial(num){
    let i = 1, total = 1;
    while (i <= num){
        total *= i;
        i+=1;
    }
    return "The factorial is " + total;
}
let number = window.prompt("Enter a number: ");
document.getElementById("practice").innerHTML = factorial(number);


//COUNT EVEN NUMBERS IN AN ARRAY
function count(arr){
    let count_evens = 0;
    for(let num of arr){
        if(num % 2 == 0){
            count_evens++;
        }
    }
    return count_evens;
}
let numbers =([1, 2, 3, 4, 6, 9, 12]);
let result = count(numbers);
document.getElementById("practice").innerHTML = 
    "Array: " + numbers.join(", ") + "<br>" + 
    "Even numbers count: " + result;
    */


