const name = 'DanielConcept';
const score = 80;

// if (score >= 75) {
//     console.log('Congratulations, ' + name + '! You have Distinction Grade!');
// } else if (score >= 60 && score < 75) {
//     console.log('Congratulations, ' + name + '! You have Credit Grade!');
// } else if (score >= 50 && score < 60) {
//     console.log('Congratulations, ' + name + '! You have Pass Grade!');
// } else if (score < 50) {            
//     console.log('Sorry, ' + name + '. You Failed.');
// }


// Using Ternary Operator 
const result = score >= 75 ? 'Distinction Grade' :
               score >= 60 ? 'Credit Grade' :
               score >= 50 ? 'Pass Grade' :
               'Failed';
console.log('Congratulations, ' + name + '! You have ' + result + '!');

//