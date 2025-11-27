export function render() {
  return `
        <div class="generator-card">
            <div class="gradient-preview" id="gradient-preview" style="height: 200px; border-radius: 0.5rem; margin-bottom: 1.5rem; background: linear-gradient(to right, #6366f1, #8b5cf6);"></div>
            
            <div class="control-group">
                <label>Direction:</label>
                <select id="direction" class="form-control">
                    <option value="to right">To Right</option>
                    <option value="to left">To Left</option>
                    <option value="to bottom">To Bottom</option>
                    <option value="to top">To Top</option>
                    <option value="to bottom right">To Bottom Right</option>
                    <option value="to bottom left">To Bottom Left</option>
                    <option value="to top right">To Top Right</option>
                    <option value="to top left">To Top Left</option>
                </select>
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Random Gradient</button>
            
            <div class="result-container">
                <div id="result" class="result-display" style="font-size: 0.9rem;">linear-gradient(to right, #6366f1, #8b5cf6)</div>
                <button id="copy-btn" class="copy-btn" title="Copy CSS">
                    <i class="fa-regular fa-copy"></i>
                </button>
            </div>
        </div>
    `;
}

export function init() {
  const generateBtn = document.getElementById("generate-btn");
  const directionSelect = document.getElementById("direction");
  const preview = document.getElementById("gradient-preview");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  function updateGradient(color1, color2) {
    const dir = directionSelect.value;
    const css = `linear-gradient(${dir}, ${color1}, ${color2})`;
    preview.style.background = css;
    resultDisplay.textContent = css;
  }

  generateBtn.addEventListener("click", () => {
    const c1 = generateRandomColor();
    const c2 = generateRandomColor();
    updateGradient(c1, c2);
  });

  directionSelect.addEventListener("change", () => {
    // Extract current colors from result text or generate new if needed
    // For simplicity, let's just regenerate or keep current if we parsed it.
    // Let's just regenerate for now to keep it simple, or better, store state.
    // Actually, let's parse the current colors from the preview style or result text.
    // But simpler: just trigger a click.
    generateBtn.click();
  });

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    navigator.clipboard.writeText(text);
    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    }, 2000);
  });
}

function generateRandomColor() {
  const hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
}
