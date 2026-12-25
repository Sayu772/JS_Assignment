const secretNumber = 7;
let guess = 0;

while (guess !== secretNumber) {
    const number = prompt("Enter a number");
    guess = parseInt(number);
    if (guess > secretNumber) {
        console.log("Too high");
    } else if (guess < secretNumber) {
        console.log("Too low");
    } else {
        console.log("Correct guess!");
    }
}
