const calcBtns = document.querySelectorAll(".calc-buttons");
const screen = document.querySelector(".calculator-screen");
const clearBtn = document.querySelector(".clear-button");
const equalBtn = document.querySelector(".equal-button");
const deleteBtn = document.querySelector(".delete-button");

let a = 0;
let b = "";
let operator = "";
screen.textContent = a;
let calculated = false;
let num = Number;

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
    alert("Division by zero is not allowed you donkey");
    a = 0;
    screen.textContent = a;
    operator = "";
    b = "";
    calculated = false;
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

calcBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.value;
    const isOperator = ["+", "-", "*", "/"].includes(value);
    if (screen.textContent.includes(".")) {
      if (button.value === ".") {
        return null;
      }
    }
    if (isOperator === true) {
      if (isOperator === true && a !== "" && operator !== "" && b !== "") {
        let result = operate(a, operator, b);
        console.log(result);
        screen.textContent = Math.round(num(result) * 1000) / 1000;
        a = Math.round(num(result) * 1000) / 1000;
        b = "";
      }
      operator = value;
      console.log(operator);
    } else if (!isOperator) {
      if (operator === "") {
        if (calculated === true || a === 0) {
          a = "";
          calculated = false;
        }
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
  a = 0;
  b = "";
  operator = "";
  screen.textContent = a;
  console.log("Cleared!");
  calculated = false;
});

equalBtn.addEventListener("click", function equal() {
  if (a !== "" && operator !== "" && b !== "") {
    let result = operate(a, operator, b);
    console.log(result);
    screen.textContent = Math.round(num(result) * 1000) / 1000;
    calculated = true;
    a = Math.round(num(result) * 1000) / 1000;
    operator = "";
    b = "";
  }
});

deleteBtn.addEventListener("click", () => {
  if (operator === "") {
    a = String(a).slice(0, -1);
    screen.textContent = a;
    console.log("delete");
    calculated = false;
  } else {
    b = String(b).slice(0, -1);
    screen.textContent = b;
    console.log("delete");
    calculated = false;
  }
  if (a === "") {
    a = 0;
    screen.textContent = a;
  }
}); // fixed delete button when deleting everything to "0"
// now need to do start, i.e. when first operation, screen should't also
// show 0 in front of the number.
