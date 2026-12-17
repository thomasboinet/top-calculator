// let a;
// let operator;
// let b;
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

function operate(a, operator, b) {
  if (operator === "+") return addition(a, b);
  else if (operator === "-") return subtraction(a, b);
  else if (operator === "*") return multiplication(a, b);
  else if (operator === "/") return division(a, b);
  else return NaN;
}

// equalBtn.addEventListener("click", function () {
//   operate();
//   screen.textContent = result;
// });

const calcBtns = document.querySelectorAll(".calc-buttons");
const screen = document.querySelector(".calculator-screen");

calcBtns.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const val = event.target.value; // may have to log this value into variable1 somehow
    console.log(val);
    screen.textContent += val;
  });
});
