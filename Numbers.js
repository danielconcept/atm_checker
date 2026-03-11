const prompt = require("prompt-sync")();

let userAge = Number(prompt("Enter your age: "));


if (isNaN(userAge)) {
    console.log("Please enter a valid number for age.");
} else if (userAge > 28 && userAge < 60) {
    console.log("You are eligible for the job.");
} else {
    console.log("You are not eligible for the job.");
}

// Ternary version (optional):
// isNaN(userAge) ? console.log("Please enter a valid number for age.") :
//     (userAge > 28 && userAge < 60) ? console.log("You are eligible for the job.") :
//     console.log("You are not eligible for the job.");