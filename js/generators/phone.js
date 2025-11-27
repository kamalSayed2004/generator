export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="country">Country Format:</label>
                <select id="country" class="form-control">
                    <option value="US">United States (+1)</option>
                    <option value="UK">United Kingdom (+44)</option>
                    <option value="IN">India (+91)</option>
                    <option value="DE">Germany (+49)</option>
                    <option value="FR">France (+33)</option>
                    <option value="AU">Australia (+61)</option>
                    <option value="JP">Japan (+81)</option>
                    <option value="BR">Brazil (+55)</option>
                    <option value="CN">China (+86)</option>
                    <option value="RU">Russia (+7)</option>
                    <option value="EG">Egypt (+20)</option>
                </select>
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Phone Number</button>
            
            <div class="result-container">
                <div id="result" class="result-display">Click Generate</div>
                <button id="copy-btn" class="copy-btn" title="Copy to Clipboard">
                    <i class="fa-regular fa-copy"></i>
                </button>
            </div>
        </div>
    `;
}

export function init() {
  const generateBtn = document.getElementById("generate-btn");
  const countrySelect = document.getElementById("country");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  generateBtn.addEventListener("click", () => {
    const country = countrySelect.value;
    const phone = generatePhone(country);
    resultDisplay.textContent = phone;

    // Add to history (if available)
    if (window.addToHistory) window.addToHistory("Phone", phone);
  });

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    if (!text || text === "Click Generate") return;

    navigator.clipboard.writeText(text);

    // Use Toast if available
    if (window.showToast) {
      window.showToast("Phone number copied!", "success");
    } else {
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      }, 2000);
    }
  });
}

function generatePhone(country) {
  if (country === "US") {
    return `+1 (${r(3)}) ${r(3)}-${r(4)}`;
  } else if (country === "UK") {
    return `+44 7${r(3)} ${r(6)}`;
  } else if (country === "IN") {
    return `+91 ${r(5)} ${r(5)}`;
  } else if (country === "DE") {
    return `+49 ${r(3)} ${r(7)}`;
  } else if (country === "FR") {
    return `+33 ${r(1)} ${r(2)} ${r(2)} ${r(2)} ${r(2)}`;
  } else if (country === "AU") {
    return `+61 4${r(2)} ${r(3)} ${r(3)}`;
  } else if (country === "JP") {
    return `+81 ${r(2)}-${r(4)}-${r(4)}`;
  } else if (country === "BR") {
    return `+55 (${r(2)}) 9${r(4)}-${r(4)}`;
  } else if (country === "CN") {
    return `+86 1${r(2)} ${r(4)} ${r(4)}`;
  } else if (country === "RU") {
    return `+7 (${r(3)}) ${r(3)}-${r(2)}-${r(2)}`;
  } else if (country === "EG") {
    return `+20 1${r(1)} ${r(8)}`;
  }
  return "";
}

function r(len) {
  let s = "";
  for (let i = 0; i < len; i++) s += Math.floor(Math.random() * 10);
  return s;
}
