// FOR LOOP
// print even numbers from 10 to 0
// for (let i = 10; i >= 0; i--) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }
// print numbers from 100 to 10 that are divisible by 10
// for ( let i = 100; i >= 10; i -= 10) {
//     console.log(i);
// }


// WHILE LOOP
// print odd numbers from 1 to 20
// let i = 1;
// while (i <= 20) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
//     i++;
// }

// COUNT DOWN TO 'BLAST OFF' 
let countdown = 5;

while (countdown >= 0) {
    if (countdown === 0) {
        console.log("BLAST OFF!");
    } else {
        console.log(countdown);
    }
    countdown--;
}
