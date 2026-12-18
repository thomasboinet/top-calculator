let a = "";
let b = "";
let operator = "";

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
    screen.textContent = alert("Division by zero is not allowed you donkey");
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

function operate(a, operator, b) {
  if (operator === "+") return addition(Number(a), Number(b));
  else if (operator === "-") return subtraction(Number(a), Number(b));
  else if (operator === "*") return multiplication(Number(a), Number(b));
  else if (operator === "/") return division(Number(a), Number(b));
  else return NaN;
}

const calcBtns = document.querySelectorAll(".calc-buttons");
const screen = document.querySelector(".calculator-screen");
const clearBtn = document.querySelector(".clear-button");

calcBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.value;
    const isOperator = ["+", "-", "*", "/"].includes(value);
    if (isOperator === true) {
      if (isOperator === true && a !== "" && operator !== "" && b !== "") {
        let result = operate(a, operator, b);
        console.log(result);
        screen.textContent = result;
        a = Number(result);
        operator = value;
        b = "";
      }
      operator = value;
      console.log(operator);
    } else if (!isOperator) {
      if (operator === "") {
        a += button.value;
        screen.textContent = a;
        console.log(Number(a));
      } else {
        b += button.value;
        screen.textContent = b;
        console.log(Number(b));
      }
    }
  });
});

clearBtn.addEventListener("click", () => {
  a = "";
  b = "";
  operator = "";
  screen.textContent = "";
  console.log("Cleared!");
});
