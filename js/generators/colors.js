export function render() {
  return `
        <div class="generator-card">
            <div class="palette-container" id="palette-container" style="display: flex; height: 200px; border-radius: 0.5rem; overflow: hidden; margin-bottom: 1.5rem;">
                <!-- Colors will be injected here -->
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate New Palette</button>
            
            <div class="result-container">
                <div id="result" class="result-display" style="font-size: 1rem;">Hex Codes will appear here</div>
                <button id="copy-btn" class="copy-btn" title="Copy All Hex Codes">
                    <i class="fa-regular fa-copy"></i>
                </button>
            </div>
        </div>
    `;
}

export function init() {
  const generateBtn = document.getElementById("generate-btn");
  const paletteContainer = document.getElementById("palette-container");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  function generatePalette() {
    paletteContainer.innerHTML = "";
    const colors = [];

    for (let i = 0; i < 5; i++) {
      const color = generateRandomColor();
      colors.push(color);

      const div = document.createElement("div");
      div.style.backgroundColor = color;
      div.style.flex = "1";
      div.style.display = "flex";
      div.style.alignItems = "end";
      div.style.justifyContent = "center";
      div.style.paddingBottom = "1rem";
      div.style.cursor = "pointer";
      div.title = "Click to copy";

      const span = document.createElement("span");
      span.textContent = color;
      span.style.backgroundColor = "rgba(0,0,0,0.5)";
      span.style.color = "white";
      span.style.padding = "0.25rem 0.5rem";
      span.style.borderRadius = "0.25rem";
      span.style.fontSize = "0.8rem";

      div.appendChild(span);

      div.addEventListener("click", () => {
        navigator.clipboard.writeText(color);
        span.textContent = "Copied!";
        setTimeout(() => (span.textContent = color), 1000);
      });

      paletteContainer.appendChild(div);
    }

    resultDisplay.textContent = colors.join(", ");
  }

  generateBtn.addEventListener("click", generatePalette);

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    if (!text || text.includes("Hex Codes")) return;

    navigator.clipboard.writeText(text);
    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    }, 2000);
  });

  // Initial generation
  generatePalette();
}

function generateRandomColor() {
  const hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
}
