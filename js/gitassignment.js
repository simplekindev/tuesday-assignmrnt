 // Number analyzer 0
let numbersList = 0;
let evenNumbers = 0;
let oddNumbers = 0;

  for (let x = 1; x <= 100;x++) {
    if (x % 2 === 0) {
      console.log(x + " - Even");
      evenNumbers++;
    } else if (x % 2 === 1) {
      console.log(x + " - odd");
      oddNumbers++;
    }
  numbersList += x;
  }
console.log("Total sum : " + numbersList);
console.log("Even Numbers : " + evenNumbers);
console.log("Odd Numbers : " + oddNumbers) ; 

console.log("");

// Student score Analyzer 
let scores = [45, 78, 92, 34, 67, 88, 51, 73, 29, 95];

let highest = scores[0];
let lowest = scores[0];
let total = 0;
let passed = 0;
let failed = 0;

for (let i = 0; i < scores.length; i++) {

    console.log("Student " + (i + 1) + " Score: " + scores[i]);

    total = total + scores[i];

    if (scores[i] > highest) {
        highest = scores[i];
    }

    if (scores[i] < lowest) {
        lowest = scores[i];
    }

    if (scores[i] >= 50) {
        passed++;
    } else {
        failed++;
    }

    if (scores[i] >= 70) {
        console.log("Grade: A");
    } else if (scores[i] >= 60) {
        console.log("Grade: B");
    } else if (scores[i] >= 50) {
        console.log("Grade: C");
    } else if (scores[i] >= 40) {
        console.log("Grade: D");
    } else {
        console.log("Grade: F");
    }
}

let average = total / scores.length;

console.log("Highest Score: " + highest);
console.log("Lowest Score: " + lowest);
console.log("Total Score: " + total);
console.log("Average Score: " + average);
console.log("Students Passed: " + passed);
console.log("Students Failed: " + failed);
