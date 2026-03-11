const prompt = require("prompt-sync")();
const username = prompt("what is your name? ");
const age = Number(prompt("How old are you? "));
const newage = age + 5;
console.log(`Hello ${username}!, in 5 years you will be ${newage} years old!`);
