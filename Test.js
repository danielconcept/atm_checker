// console.log("Testing ...");
// console.log(10 + 5);
// console.log("It works.");


// FOR Loop
// const Courses = ["JavaScript", "Python", "Java", "C++"];
// for (let i = 0; i < Courses.length; i++) {
    //   console.log(Courses[i]);
// }

// Ternary Operator
// let score = 78;
// let result = score >= 75 ? "Distinction Grade" :
//              score >= 60 ? "Credit Grade" :
//              score >= 50 ? "Pass Grade" :
//              "Failed" ;
//  console.log(`COngratulation! I have ${result}!`);


const Cars = ["BMW", "Benz", "Rolls-Royce", "Lamborghini", "Bugatti"];

// for (let i = 0; i < Cars.length; i++) {
//     console.log(Cars[i]);
// }

// Using forEach method
// Cars.forEach(function(car) {
//     console.log(car);
// });

// // Using for...of loop
// for (const car of Cars) {
//     console.log(car);
// }

// Using for...in loop
// for (const index in Cars) {
//     console.log(Cars[index]);
// }

// users = ["ali", "guest_1", "sara", "guest_2", "john"];
// // Using for...continue statement
// for (const user of users) {
//     if (user.startsWith("guest")) {
//         continue; // Skip the current iteration and move to the next one
//     }
//         console.log(`Welcome, ${user}!`);
// } 
// //
// const data = [10, null, 25, undefined, 30, 0, 5];
// // Using for...continue statement
// for (const value of data) {
//     if (value === 0 || value === null || value === undefined) {
//         continue; // Skip the current iteration and move to the next one
//     }       console.log(value);
// }


let x = new String("John");  // x is an object
let y = new String("John");  // y is an object
    console.log(x==y); // false, because x and y are different objects