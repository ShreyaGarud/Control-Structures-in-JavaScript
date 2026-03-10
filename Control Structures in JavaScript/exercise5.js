let num = parseInt(prompt("Enter a number:"));
let sum = 0;

do {
    let digit = num % 10;   // get last digit
    sum = sum + digit;      // add to sum
    num = Math.floor(num / 10); // remove last digit
} while (num > 0);

console.log("Sum of digits:", sum);