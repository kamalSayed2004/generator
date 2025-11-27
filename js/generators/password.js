export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="pass-length">Password Length: <span id="length-val">16</span></label>
                <input type="range" id="pass-length" min="6" max="64" value="16" class="form-control">
            </div>
            
            <div class="control-group checkbox-group">
                <label><input type="checkbox" id="inc-upper" checked> Include Uppercase</label>
                <label><input type="checkbox" id="inc-lower" checked> Include Lowercase</label>
                <label><input type="checkbox" id="inc-numbers" checked> Include Numbers</label>
                <label><input type="checkbox" id="inc-symbols" checked> Include Symbols</label>
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Password</button>
            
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
  const lengthInput = document.getElementById("pass-length");
  const lengthVal = document.getElementById("length-val");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  lengthInput.addEventListener("input", () => {
    lengthVal.textContent = lengthInput.value;
  });

  generateBtn.addEventListener("click", () => {
    const length = +lengthInput.value;
    const hasUpper = document.getElementById("inc-upper").checked;
    const hasLower = document.getElementById("inc-lower").checked;
    const hasNumber = document.getElementById("inc-numbers").checked;
    const hasSymbol = document.getElementById("inc-symbols").checked;

    const password = generatePassword(
      hasUpper,
      hasLower,
      hasNumber,
      hasSymbol,
      length
    );
    resultDisplay.textContent = password;

    if (window.addToHistory && password !== "Select at least one option") {
      window.addToHistory("Password", password);
    }
  });

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    if (
      !text ||
      text === "Click Generate" ||
      text === "Select at least one option"
    )
      return;

    navigator.clipboard.writeText(text);

    if (window.showToast) {
      window.showToast("Password copied!", "success");
    } else {
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      }, 2000);
    }
  });
}

function generatePassword(upper, lower, number, symbol, length) {
  let generatedPassword = "";
  const typesCount = upper + lower + number + symbol;
  const typesArr = [{ upper }, { lower }, { number }, { symbol }].filter(
    (item) => Object.values(item)[0]
  );

  if (typesCount === 0) {
    return "Select at least one option";
  }

  for (let i = 0; i < length; i += typesCount) {
    typesArr.forEach((type) => {
      const funcName = Object.keys(type)[0];
      generatedPassword += randomFunc[funcName]();
    });
  }

  const finalPassword = generatedPassword.slice(0, length);
  return finalPassword;
}

const randomFunc = {
  upper: getRandomUpper,
  lower: getRandomLower,
  number: getRandomNumber,
  symbol: getRandomSymbol,
};

function getRandomLower() {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
  return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
  const symbols = "!@#$%^&*(){}[]=<>/,.";
  return symbols[Math.floor(Math.random() * symbols.length)];
}
