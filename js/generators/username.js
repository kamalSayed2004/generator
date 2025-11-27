export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="username-type">Username Type:</label>
                <select id="username-type" class="form-control">
                    <option value="random">Random (Adjective + Noun)</option>
                    <option value="tech">Tech/Dev Themed</option>
                    <option value="gamer">Gamer Style</option>
                </select>
            </div>
            
            <div class="control-group checkbox-group">
                <label><input type="checkbox" id="inc-numbers" checked> Include Numbers</label>
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Username</button>
            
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
  const typeSelect = document.getElementById("username-type");
  const incNumbers = document.getElementById("inc-numbers");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  generateBtn.addEventListener("click", () => {
    const type = typeSelect.value;
    const useNumbers = incNumbers.checked;
    const username = generateUsername(type, useNumbers);
    resultDisplay.textContent = username;

    if (window.addToHistory) window.addToHistory("Username", username);
  });

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    if (!text || text === "Click Generate") return;

    navigator.clipboard.writeText(text);

    if (window.showToast) {
      window.showToast("Username copied!", "success");
    } else {
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      }, 2000);
    }
  });
}

function generateUsername(type, useNumbers) {
  const adjectives = [
    "Happy",
    "Swift",
    "Silent",
    "Cosmic",
    "Neon",
    "Cyber",
    "Pixel",
    "Quantum",
    "Mega",
    "Hyper",
  ];
  const nouns = [
    "Coder",
    "Ninja",
    "Wolf",
    "Eagle",
    "Falcon",
    "Tiger",
    "Panda",
    "Dev",
    "Bot",
    "Surfer",
  ];
  const techWords = [
    "Stack",
    "Overflow",
    "Null",
    "Void",
    "Root",
    "Admin",
    "Sudo",
    "Bash",
    "Script",
    "Byte",
  ];
  const gamerPrefixes = ["xX", "Pro", "Elite", "Noob", "Epic", "Legend"];

  let name = "";

  if (type === "random") {
    name = getRandom(adjectives) + getRandom(nouns);
  } else if (type === "tech") {
    name = getRandom(adjectives) + getRandom(techWords);
  } else if (type === "gamer") {
    name = getRandom(gamerPrefixes) + getRandom(nouns);
    if (Math.random() > 0.5) name += "Xx";
  }

  if (useNumbers) {
    name += Math.floor(Math.random() * 1000);
  }

  return name;
}

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
