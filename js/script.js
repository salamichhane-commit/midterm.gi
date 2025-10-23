
function calculateFactorial() {
  const input = document.getElementById("factorialInput").value;
  let factorial = 1;

  for (let i = 1; i <= input; i++) {
    factorial *= i;
  }

  const output = document.getElementById("output");
  output.innerHTML = `${input}! = ${factorial}`;
}

document.querySelectorAll("[data-bs-theme-value]").forEach(button => {
  button.addEventListener("click", function() {
    const theme = this.getAttribute("data-bs-theme-value");
    document.body.setAttribute("data-bs-theme", theme);
  });
});
