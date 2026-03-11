const prompt = require("prompt-sync")();

let correctPin = "4321";
let Attempt = 3;
let loggedIn = false;

while (Attempt > 0 && !loggedIn){
    let pin = prompt("Enter PIn:");
    
    if (pin === correctPin){
    console.log("Access granted");
    loggedIn = true;
    } else {
      Attempt--;
      console.log(`Incorrect pin. Attempts left: ${Attempt}`);
    }
}
if (!loggedIn){
   console.log("Card blocked. Please contact your bank.");
} else{
    let currentBalance = 50000;
    let withdrawAmount = Number(prompt("Enter the Amount to be withdrawn:"));
    
    if ( withdrawAmount <= currentBalance){
       console.log("Transaction Successful");
    } else {
       console.log("Insufficient Balance");
       
       while(withdrawAmount > currentBalance ) {
            withdrawAmount = Number(prompt("Enter the Amount to be withdrawn:"));
       }
   }
    console.log("Processing Transaction...");
    currentBalance -= withdrawAmount;
    console.log(`New Balance: ${currentBalance}`);
    console.log("Exit");      
    
}