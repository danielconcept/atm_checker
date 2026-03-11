const prompt = require("prompt-sync")();

const name = prompt("Enter your name: ");
const score = Number(prompt("Enter your score: "));

if (score >= 75) {
    console.log("Congratulations, " + name + "! You have Distinction Grade!");
} else if (score >= 60) {
    console.log("Congratulations, " + name + "! You have Credit Grade!");
} else if (score >= 50) {
    console.log("Congratulations, " + name + "! You have Pass Grade!");
} else {
    console.log("Sorry, " + name + ". You Failed.");
}
