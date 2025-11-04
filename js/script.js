
function calculateFactorial() {
  const input = document.getElementById("userInput").value;
  const outputDiv = document.getElementById("output");

  if (input === "" || input < 0) {
    outputDiv.textContent = "Please enter a valid non-negative number.";
    return;
  }

  let result = 1;
  for (let i = 1; i <= input; i++) {
    result *= i;
  }

  outputDiv.textContent = `${input}! = ${result}`;
}

function setDarkMode() {
  document.body.classList.remove("bg-light");
  document.body.classList.add("bg-dark", "text-light");
  document.querySelector("footer").style.backgroundColor = "#6c757d";
  document.querySelector("header").style.backgroundColor = "#6c757d";
}

function setLightMode() {
  document.body.classList.remove("bg-dark", "text-light");
  document.body.classList.add("bg-light");
  document.querySelector("footer").style.backgroundColor = "#f8f9fa";
  document.querySelector("header").style.backgroundColor = "#f8f9fa";
}
