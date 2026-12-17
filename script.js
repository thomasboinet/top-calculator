let variable1;
let operator;
let result;
let variable2;

function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

const btn = document.querySelectorAll(".btn-variable");
const screen = document.querySelector(".calculator-screen");

btn.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const val = event.target.value;
    console.log(val);
    screen.textContent += val;
  });
});

// Create the functions that update one of your number variables when the calculator’s digit buttons are clicked.
// Your calculator’s display should also update to reflect the value of that number variable.

function updateNumber() {}
// person clicks button, get value of that button, assign it to variable1, add variable 1 to the display.

function operate(operator, variable1, variable2) {
  switch (operator) {
    case "+":
      return addition(variable1, variable2);
    case "-":
      return subtraction(variable1, variable2);
    case "*":
      return multiplication(variable1, variable2);
    case "/":
      return division(variable1, variable2);
    case "=":
      return result; // will need to change this for the = sign to display the resulting value of operation.
  }
}
