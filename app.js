
const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));
// Exercise 1


function isAdult(x){
    if (x>=18){
        return "adult"
    } else{
        return "minor"
    }
}
console.log(isAdult (10))

// Exercise 2

function isCharAVowel(letter){
    if (letter==="a" || 
        letter==="e" ||
        letter==="i" ||
        letter==="o" ||
        letter==="u"){
        return "true";
    }
    else{
        return "false";
    }
}

console.log(isCharAVowel("e"))
// 
function generateEmail(name, domain){
    return `${name}${domain}`;
}
console.log(generateEmail('johnsmith', '@example.com'))
function greetUser(name) {
  const now = new Date();
  const hour = now.getHours();

//   let timeOfDay;

//   if (hour < 12) {
//     timeOfDay = 'morning';
//   } else if (hour < 18) {
//     timeOfDay = 'afternoon';
//   } else {
//     timeOfDay = 'evening';
//   }

//   return `Good ${timeOfDay}, ${name}!`;
// }

// console.log(greetUser('Sam'));
// 
// function greetUser(name, timeOfDay){
//   return `Good ${timeOfDay}, ${name}!`

// }
// //
// console.log(greetUser("Sam", "morning"));

const maxOfThree = function(num1, num2, num3){
  if(num1 >= num2 && num1 >= num3 ) {
    return num1;
  } else if(num2 >= num1 && num 2>= num3){
    return num2
  } else{
    return num3
  }
}

function userName(firstName, lastName){
  return
}
firstName.substring(0, 3) +
lastName.substring(0, 3) +]
