// let studentName = "John Doe";
// let maths = 78;
// let english = 81;
//  let javascript = 95;

// function calculateResult(){
//   let total = maths + english + javascript;
//   let average = total / 3;
//   let percentage = (total / 300) * 100;
//   return { total, average, percentage };
// }

// console.log("STUDENT REPORT");
// console.log("Name: " + studentName);
// console.log("Maths: " + maths);
// console.log("English: " + english);
// console.log("Javascript: " + javascript);
// console.log("Total: " + calculateResult().total);
// console.log("Average: " + calculateResult().average.toFixed(2));
// console.log("Percentage: " + calculateResult().percentage.toFixed(2) + "%");


// Third assignment
// function checkResult(english, mathematics, science, civic, computer) {
//   let total = english + mathematics + science + civic + computer;
//   let average = total / 5;
  
//   //Determine Grade based on average score
//   let grade;

//   if (average >= 70 && average <= 100) {
//     grade = "A";
//   } else if (average >= 60 && average < 70) {
//     grade = "B";
//   } else if (average >= 50 && average < 60) {
//     grade = "C";
//   } else {
//     grade = "F";
//   }


//   let resultMessage = average >= 50 
//   ? "Congratulations! You have passed the exam." 
//   : "Sorry, you have failed the exam.";

//   console.log("Chukwujeku Victor's Result");
//   console.log("Average score ; " + average.toFixed(2));
//   console.log("Grade: " + grade);

//   console.log(resultMessage);
// }

// checkResult(25, 10, 30, 15, 15);

// //Fourth assignment
// function atmWithdrawal(withdrawMoney){
//   let balance = 100000
//   if (withdrawMoney <= 0){
//     console.log("Invalid Amount");
//   } else if (withdrawMoney <= balance){
//     balance -= withdrawMoney;
//     console.log("withdrawal Sucessful");
//     console.log("Remaining Blance: $" + balance);
//   } else {
//     console.log("Insufficient Funds.");
//   }
// }

// atmWithdrawal(20000) //success
// atmWithdrawal(1000000)//Insufficient Funds
// atmWithdrawal(-600)//Invalid

// Weekend assignment
// Student Result Checker
// let studentName = "chibuike Pascal";
// let maths = 98;
// let english = 92;
// let Javascript = 89;

// function calculateAverage() {
//   let total = maths + english + Javascript;
//   let average = total / 3;
//   return average.toFixed(2);
// }
// function getGrade() {
//     if (calculateAverage() >= 70 && calculateAverage() <= 100) {
//       console.log("A");
//     } else if (calculateAverage() >= 60 && calculateAverage() < 70) {
//       console.log("B");
//     } else if (calculateAverage() >= 50 && calculateAverage()  < 60) {
//       console.log("C");
//     } else if (calculateAverage() >= 45 && calculateAverage() < 50) {
//       console.log("D");
//     } else if (calculateAverage() >= 0 && calculateAverage() < 45) {
//       console.log("F");
//     }
//   }

//   let status = calculateAverage() >= 50
//   ? "Pass"
//   : "Fail";

//   let bonus = calculateAverage() >= 90
//   ? "Excellent! Keep it up"
//   : "";
  
  
  
  
//   console.log(studentName);
//   console.log("Maths: " + maths);
//   console.log("English: " + english);
//   console.log("Javascript: " + Javascript);
//   console.log("Average: " + calculateAverage());
//   getGrade();
//   console.log(status);
//   console.log(bonus);

// console.log("");

//   // Assignment 2
//   // ATM Withdrawal Machine
//   let accountHolder = "Wilson Dev";
//   let currentBalance = 1000000;
//   let withdrawalAmount = 50000;
//   let PinEntered = 1234;
//   let correctPin = 1234;

//   function verifyPin() {
//     if (PinEntered === correctPin) {
//       return true;
//     } else {
//       return false;
//     }
//   }
//   function withdraw() {
//     if (verifyPin(true)) {
//       if (withdrawalAmount <= 0) {
//         console.log("Invalid Withdrawal Amount");
//       } else if (withdrawalAmount > 0 && withdrawalAmount <= currentBalance && withdrawalAmount <= 20000) {
//         currentBalance -= withdrawalAmount;
//         console.log(currentBalance);
//         console.log("Transaction Successful");
//       } else if (withdrawalAmount > 0 && withdrawalAmount <= currentBalance && withdrawalAmount > 20000) {
//         currentBalance -= withdrawalAmount;
//         currentBalance -= 100;
//         console.log(currentBalance);
//         console.log("Transction Successful");
//       }else if (withdrawalAmount > 0 && withdrawalAmount > currentBalance) {
//         console.log(currentBalance);
//         console.log("Insufficient Balance");
//       }
//     } else if (verifyPin(false)) {
//       console.log("Incorrect PIN");
//     }
//   }
//   console.log("Account holder: " + accountHolder);
//   console.log("Original balance: " + currentBalance);
//   console.log("Withdrawal Amount: " + withdrawalAmount);
//   console.log("Remaining Balance : ") + withdraw();
  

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
