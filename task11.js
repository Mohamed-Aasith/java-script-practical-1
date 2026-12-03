let firstNumber = 100;
let secondNumber = 200;

console.log(firstNumber, secondNumber);

const temporaryNumber = firstNumber;
firstNumber = secondNumber;
secondNumber = temporaryNumber;

console.log(firstNumber, secondNumber);
