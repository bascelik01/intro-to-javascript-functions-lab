
// Exercise 1
const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));

// Exercise 2
function isAdult(age){
if (age>=18)
  return "Adult"
else{
  return "Minor"
}
}
console.log(isAdult(10))
console.log(isAdult(20))

// Exercise 3
function isCharAVowel(letter){
  if(letter==='a'||
     letter==='e'||
     letter==='i'||
     letter==='o'||
     letter==='u')
      return true

     else{
      return false
     }
    } 

console.log(isCharAVowel('a'))
console.log(isCharAVowel('b'))

//Exercise 4


function generateEmail(name, domain){
    return name + "@" + domain;
}
console.log(generateEmail('johnsmith', 'example.com'))

// Exercise 5
function greetUser(name, timeOfDay){
  return `Good ${timeOfDay}, ${name}!`

}

console.log(greetUser("Sam", "morning"));



// Exercise 6
function maxOfThree(x, y, z){
if(x>=y && x>=z)
    return x
 else if(y>=x && y>=z){
    return y 
 }
 else(z>=y, z>=x);{
    return z
 }
 }

 console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

// Excercise 7
function calculateTip(billAmount, tipPercent) {
  return billAmount * (tipPercent / 100);
}

console.log("Exercise 7 result:", calculateTip(50, 20)); // 10

// exercise 8
function convertTemperature(temp, scale) {
  if (scale === 'C') {
    return (temp * 9/5) + 32;
  } else if (scale === 'F') {
     return (temp - 32) * 5/9;
  }
  }
console.log("Exercise result (32°C to F):", convertTemperature(32, 'C')); // 89.6
console.log("Exercise result (32°F to C):", convertTemperature(32, 'F')); // 0

// exercise 9
function basicCalculator(num1, num2, operation){
if (operation === 'add'){
    return num1+num2
}else if(operation==='subtract'){
    return num1-num2
}else if(operation==='multiply'){
    return num1*num2
}else if (operation==='divide'){
    return num1/num2
}
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));


