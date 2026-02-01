// Get display
let display = document.getElementById("display");

// Get all buttons
let buttons = document.querySelectorAll("button");

// Get history list
let historyList = document.getElementById("historyList");

// Store calculation
let currentInput = "";

// Store history
let history = [];

// Loop through all buttons
buttons.forEach(function (button) {

  button.addEventListener("click", function () {

    let value = button.textContent;

    // Clear
    if (value === "C") {
      currentInput = "";
      display.value = "";
      return;
    }

    // Backspace
    if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
      return;
    }

    // Equals
    if (value === "=") {
      try {
        let expression = currentInput
          .replace("×", "*")
          .replace("÷", "/")
          .replace("^", "**");

        let result = eval(expression);

        // Save to history
        history.unshift(currentInput + " = " + result);
        updateHistory();

        display.value = result;
        currentInput = result.toString();

      } catch (error) {
        display.value = "Error";
        currentInput = "";
      }
      return;
    }

    // Normal buttons
    currentInput += value;
    display.value = currentInput;

  });

});

// Update history UI
function updateHistory() {
  historyList.innerHTML = "";

  for (let i = 0; i < history.length && i < 8; i++) {
    let li = document.createElement("li");
    li.textContent = history[i];
    historyList.appendChild(li);
  }
}
