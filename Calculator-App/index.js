let num1 = Number (prompt("Enter the first number of operation"));
let num2 = Number (prompt("Enter the second number of operation"));
document.getElementById("num1-el").textContent = num1;
document.getElementById("num2-el").textContent = num2;

let sumEl = document.getElementById("sum-el");
// Create four functions: add(), subtract(), divide(), multiply()
function add() {
  let result = num1 + num2;
  sumEl.textContent = "Sum: " + result;
}
function substract() {
  let result = num1 - num2;
  sumEl.textContent = "Sum: " + result;
}
function divide() {
  let result = num1 / num2;
  sumEl.textContent = "Sum: " + result;
}
function multiply() {
  let result = num1 * num2;
  sumEl.textContent = "Sum: " + result;
}
// Call the correct function when the user clicks on one of the buttons
// Perform the given calculation using num1 and num2
// Render the result of the calculation in the paragraph with id="sum-el"

// E.g. if the user clicks on the "Plus" button, you should render
// "Sum: 10" (since 8 + 2 = 10) inside the paragraph with id="sum-el"
