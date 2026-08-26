// Dom is javascript library for manipulatyingnthe HTML document

// Selecting an element from the HTML document 
let element = document.getElementById("id");
console.log(element);

// Selecting multiple elements from the HTML document 
// let elements = document.getElementsByClassName("class");
// console.log(elements);

// Selecting multiple elements from the HTML document 
let element1 = document.getElementsByTagName("tag");
console.log(element1);

// selection by querySelector 
let element2 = document.querySelector("#id");
console.log(element2);

// selection by querySelectorAll
let element3 = document.querySelectorAll(".class");
console.log(element3);

const heading = document.getElementById("id1");
// Changing the text content of an element 
element.textContent = "Hello World";
console.log(element.textcontent);

heading.innerHTML = "<i>Hello World</i>";
console.log(element.innerHTML);

// styling an element 
element.style.color = "red";
element.style.fontSize = "20px";
element.style.backgroundColor = "Yellow";
element.style.color = "white";

// classlist 
const list = document.querySelectorAll(".class");
list[0].classList.add("new-class");
list[1].classList.add("new-class");
list[1].classList.remove("new-class");
list[2].classList.toggle("new-class");

const button = document.getElementById("button");
const display = document.getElementById("display");

button.addEventListener("click", function () {
    const now = new Date();

    display.textContent = now.toString();
});