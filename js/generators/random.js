export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="min-num">Minimum Value:</label>
                <input type="number" id="min-num" value="1" class="form-control">
            </div>
            
            <div class="control-group">
                <label for="max-num">Maximum Value:</label>
                <input type="number" id="max-num" value="100" class="form-control">
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Number</button>
            
            <div class="result-container">
                <div id="result" class="result-display" style="font-size: 3rem; text-align: center; font-weight: 700;">?</div>
            </div>
        </div>
    `;
}

export function init() {
  const generateBtn = document.getElementById("generate-btn");
  const minInput = document.getElementById("min-num");
  const maxInput = document.getElementById("max-num");
  const resultDisplay = document.getElementById("result");

  generateBtn.addEventListener("click", () => {
    const min = parseInt(minInput.value);
    const max = parseInt(maxInput.value);

    if (isNaN(min) || isNaN(max)) {
      resultDisplay.textContent = "Error";
      return;
    }

    if (min > max) {
      resultDisplay.textContent = "Min > Max";
      return;
    }

    const random = Math.floor(Math.random() * (max - min + 1)) + min;

    // Simple animation effect
    let count = 0;
    const interval = setInterval(() => {
      resultDisplay.textContent =
        Math.floor(Math.random() * (max - min + 1)) + min;
      count++;
      if (count > 10) {
        clearInterval(interval);
        resultDisplay.textContent = random;
      }
    }, 50);
  });
}
