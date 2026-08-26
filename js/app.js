var Studentname = "kenechukwu";

// if (Studentname === True){
//   var Studentname = "Amara";
// }

function greet () {
  var Studentname = "Chinonso";
}

let StudentId = 1876; //Paschal case or Upper camel case
let studentId = 1043; //Lower camel case or small camel case
let studentId12 = 1043; //Lower camel case or small camel case
let student_Id = 1043; //Lower camel case or small camel case


const PI = 3.142; //constant variable


let course = "Javascript"

console.log(course);

// Data types in javascript
//Primitive data types
let age = 20; //Number
let name = "kenechukwu"; // string
let isStudent = true; //Boolean
let address = null; //null
let phonenumber; //undefined
let symbol = Symbol("id"); //Symbol
let bigInt = 1234567890; //BigInt

//Non-primitive data types
let arr = [1, 2, 3, 4, 5]; // Array
let obj = { name: "kenechukwu", age :20}; // Object
let func = function() { console.log("Hello World"); }; // Function

let value = arr[0]; //Accessing the first element of the array
console.log(value);

let value2 = obj.name; //Acessing the name property of the object




// Default Parameters In Javascript
function greet(name = "Kenechukwu"){
  console.log("Hello, " + name);
}

greet();//Calling the function without an argument

//Function Expressions

let square = function(num) {
  return num * num;
}

console.log(square(5));//25

//Higher Order Functions
function sum(num1, num2){
  return num1 + num2;
}

function displayResult(result) {
  console.log("The result is: " + result);
}

displayResult(sum(10, 5)); //The result is: 15

//Callback Function
//A food order menu
function orderFood (food, callback) {
  console.log("You have ordered " + food);
  callback();
}
function thankYou() {
  console.log("Thank you for your order");
}
thankYou();//Tthank you for your order

function processOrder (){
  console.log("Your order is being processed");
}

processOrder();// Your order is being processed

function ReadytoServe () {
  console.log("your order is ready to serve")
}

orderFood("Fried Rice ", ReadytoServe);

// function greet(name = Kenechukwu){
//   console.log(name);
// }
// function hello(person){
//   console.log("Good morning, " + person);
// }

// hello(greet);// Good morning, Kenechukwu


//SetTimeout Function
setTimeout(function(){
  console.log("This message is displayed after 3 seconds")
}, 3000);

//Scope of functions
//Global scope
let name1 = "Kenechukwu";//Global variable

function greet() {
  console.log("Hello, " + name);//Accessing the local variable
}

// Local scope
function greet() {
  let name = "Kenechukwu"; //Local variable
  console.log("Hello, " + name);// Accessing the local variable
}

// Block scope
if (true) {
  let name = "Kenechukwu";// Block scoped variable
  console.log("Hello, " + name);// Accessing the block scoped variable
}

// nested scope
function outerFunction() {
  let name = "knechukwu"; //Outer function variable
  function innerFunction() {
    let name1 = "Amara"; //Inner function variable
    console.log("Hello, " + name);// Accessing the outer function variable
  }
  innerFunction();
  console.log("Hello, " + name1)//Accessing the inner function variable
}

//Closures
//Closures is when an inner function remembers the variables of its outer function even after the outer function
//even after the outer function has finished executing.
function closure() {
  let count = 0;// Outer function variable
  function innerFunction() {
    // Accessing the outer function variable
    count += 1;// Incrementing the outer function variable
    console.log(count)// Displaying the outer function variable
  }
  return innerFunction; // Returning the inner function
}
const closure2 = closure();// Calling the outer function and storing the inner function in a variable
console.log(closure2());// 1
console.log(closure2());// 2
console.log(closure2());// 3
console.log(closure2());// 4

// Conditional statement
// if statement
let age1 = 20;
if (age1 >= 18) {
  console.log("You are an adult");
} else {
  console.log("You are not an adult");
}

//Conditional statements
// if else statement
let age2 = 20;
if (age >= 18) {
  console.log("You are an adult");
} else if (age >= 13) {
  console.log("You are a teenager");
} else {
  console.log("You are a child");
}

// nested if Statement
let breadname = "Lovebite";
if (breadname === "Lovebite") {
  let freshness = "True";
  if (freshness === "True") {
    console.log("The bread is fresh");
  } else {
    console.log("The bread is not fresh");
  }
} else {
  console.log("The bread is not a Lovebite");
}

// Switch statement
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("Today is Monday");
    break ;
  case "Tuesday":
    console.log("Today is Tuesday");
    break ;
  case "Wednesday":
    console.log("Today is Wednesday");
    break ;
  case "Thursday":
    console.log("Today is Thursday");
    break ;
  case "Friday":
    console.log("Today is Friday");
    break;
  case "Saturday":
    console.log("Today is saturday");
    break;
  case "Sunday":
    console.log("Today is Sunday");
    break;
    default:
      console.log("Invalid day");
}

// Arrays in Javascript
let fruits= ["Apple" , "Banana","Orange", "Mango"];
console.log(fruits[0]);// Accessing the first element
console.log(fruits[1]);// Accessing the second element
console.log(fruits[2]);// Accessing the third element
console.log(fruits[3]);// Accessing the fourth element

const color = ["Red", "Green", "Blue", "Yellow"];
let colorLength = color.length;// Getting the length of the array
console.log(colorLength);// 4

let stringL = "Here are the javascript developers";
let StringLength = stringL.length;
console.log(StringLength);// 34

let colorIndex = color.indexOf("Blue");// Getting the index of an element
console.log(colorIndex); // 2

// Editing an array item
color[0] = "pink";// Changing the first element
console.log; // ["Pink", "Green", "Blue", "Yellow"]

// Array Methods
// Push, Pop, Shift, unshift, Splice, Slice, Concat, Join, Reverse, sort.

// Push method
fruits.push("strawberry");// Adding an element to the end of the array
console.log(fruits);// ["Apple", "Banana","orange", "Mango", "Strawberry"]

// Pop method
fruits.pop();
console.log(fruits);// ["Apple", "Banana", "Orange", "Mango"]

// Shift method 
fruits.shift();
console.log(fruits); // ["Banana", "Orange", "Mango"]

// Unshift method
fruits.unshift("Pineapple");
console.log(fruits);// ["Pineapple", "Banana", "Orange", "Mango"]

// Splice method 
// This meth0d can be used to add remove or modify an array Item.
// Addition of any array item using splice method 
fruits.splice (2, 0, "Grape");
console.log(fruits); //  ["Pineapple", "Banana", "Grape", "Orange", "Mango"]

// Removal of an array item using splice method 
fruits.splice(2, 1, "Watermelon");
console.log(fruits);// ["Pineapple", "Banana", "Watermelon", "Mango"]

// Modification of an array item using splice method 
fruits.splice(2, 1), "Watermelon";
console.log(fruits);// ["Pineapple", "Banana","Watermelon", "Mango", "Strawberry"]

// Slice method 
// This method can be used to create a new array from an existing array 
let newFruits = fruits.slice(1, 3);
console.log(newFruits); // ["Banana", "Watermelon]"

// Concat method 
let vegetables = ["Carrot", "Potato", "Tomato"];
let food= fruits.concat(vegetables);
console.log(food);

// Join method 
let foodString = food.join(",");
console.log(foodString);// "Pineapple", "Banana", "Watermelon", "Mango", "Carrot", Potato, Tomato

// includes method 
let isIncluded = food.includes("Mango");
console.log(isIncluded);// true

// reverse method 
let reversedFood = food.reverse();
console.log(reversedFood);// ["Tomato", "Potato", "Carrot", "Mango", "Watermelon", "Banana", "Pineapple"]

// Methods for sorting an array
// sort method
let sortedFood = food.sort((a,b) => a - b);
console.log(sortedFood);

// Find method
let foundFood = food.find(function(item) {
return item === "Mango";
}); 
console.log(foundFood);// "Mango"

// filter method
let filterFood = food.filter(function(item) {
  return item.length > 5;
});
console.log(filterFood);// ["Banana", "Carrot", "Potato", "Pineapple", "Watermelon"]

// map method 
let mappedFood = food.map(function(item) {
  return item.toUpperCase();
});
console.log(mappedFood);// ["BANANA", "CARROT", "MANGO", "POTATO", "PINEAPPLE", "TOMATO", "WATERMELON"]

// Loops in javascript 
// We make use of loops to execute a code that is repeated multiple times 
// Here are all the loops we have in javascript 
// For loop 
// while loop 
// Do while 
// for in 
// for each 

// For loop example 
for (let i = 0;i < 5;i++) {
  console.log(i);
}

for (let x = 10; x > 0; x--) {
  console.log(x);
}

let timetable = 5;
for (let i = 1; i <= 12; i++) {
  let calculation = timetable * i;
  console.log(timetable + "x" + i + "=" + calculation);
}

// While loop 
let busNumber = 1;
let foundYourBus = true;
while (!foundYourBus) {
  console.log("Bus number" + busNumber + "is not your bus");
  if (busNumber === 5) {
    foundYourBus = true;
    console.log("Bus number" + busNumber + "is your bus");
  }
  else {
    busNumber++;
  }
}

// Do while 
// Pos Automation
let attempt = 0;
let correctPin = "1243";
let enteredPin = ["1243", "1234", "4321", "1243"];
let pin = "";

do {
  pin = enteredPin[attempt];
  console.log("Attempt" + (attempt + 1) + ": Entered pin is " + pin);
  attempt++;
} while (pin !== correctPin && attemnpt < enteredPin.length);

console.log("Correct pin entered: " + pin);

//For...ofloop
let fruits_1 = ["Apple", "Banana", "Orange", "Mango"];

for (let fruit of fruits_1) {
  console.log(fruit);
}

//For...Inloop
let candidate = {
  name: "Kenechukwu",
  age: 20,
  course: "Javascript",
};

for (let key in candidate) {
  console.log(key + ": " + candidate[key]);
}

// for each loop 
let fruits_2 = ["Apple", "Banana", "Orange", "Mango"];
fruits_2.forEach(function (fruit) {
  console.log(fruit);
});

// objects in Javascript
let student = {
  name: "Kenechukwu",
  age: 20,
  course: "Javascript",
};

// Accessing objects properties 
console.log(student.name);

// Methods in objects 
let student2 = {
  name: "Kenechukwu",
  age: 20,
  greet: function() {
    console.log("Hello, " + this.name);
  }
};
student2.greet();

// Nested objects 
let customerDetails = {
  nameId : "Anthony",
  ageId : "23",
  personalDetails : {
    password : 1234,
    accountBalance : 50000,
    email : "nedutony60@gmail.com"
  }
}

console.log(customerDetails.personalDetails.accountBalance);

// Objects.keys, Object.value, Object.entries. 

console.log(Object.keys(customerDetails));
console.log(Object.values(customerDetails));
console.log(Object.entries(customerDetails));

// Addition of a new value to the already existing Object

customerDetails.address = "Awka, Anambra State.";

// Destructuring of an Object values.
const {nameId, ageId} = customerDetails;
console.log (nameId , ageId);

// spread operator in object 
// We use ...(Triple dots) to denote the spread operator 
const BaseAccount = {
  type : "savings",
  currency : "$",
}

const fullAcount = {
  ...BaseAccount,
  name : "Anthony",
  currency : 45000
}

console.log (fullAcount);

// Object assign 
const mergedObject = Object.assign({}, BaseAccount, customerDetails);
console.log (mergedObject);
const config = Object.freeze({apiKey: 134});
config.apiKey = "Changed";
console.log(config);