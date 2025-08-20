const BASE_NUMBER = 10;
const outputDiv = document.getElementById('output');

function addLine(text) {
  outputDiv.innerHTML += `<p>${text}</p>`;
}

let name = prompt("What's your name?");
let number = parseInt(prompt("Enter a number:"));

addLine(`Hello, ${name}`);

addLine(`Sum: ${BASE_NUMBER + number}`);
addLine(`Difference: ${BASE_NUMBER - number}`);
addLine(`Product: ${BASE_NUMBER * number}`);
addLine(`Quotient: ${BASE_NUMBER / number}`);

let sentence = prompt("Enter a short sentence:");
addLine(`Uppercase: ${sentence.toUpperCase()}`);
addLine(`Lowercase: ${sentence.toLowerCase()}`);

if (number >= 0) {
  addLine("Your number is positive.");
} else {
  addLine("Your number is negative.");
}

let result = (number >= 0) ? "Positive" : "Negative";
addLine(`Ternary: ${result}`);

addLine("For loop (1 to your number):");
for (let i = 1; i <= number; i++) {
  addLine(i);
}

addLine("While loop (countdown from 5):");
let count = 5;
while (count >= 0) {
  addLine(count);
  count--;
}

function greetUser(username) {
  addLine(`Hello, ${username}!`);
}
greetUser(name);

let fruits = [];
for (let i = 0; i < 3; i++) {
  fruits.push(prompt(`Enter favorite fruit #${i + 1}:`));
}
addLine(`Your favorite fruits are: ${fruits.join(", ")}`);