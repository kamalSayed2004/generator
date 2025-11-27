export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="email-domain">Custom Domain (Optional):</label>
                <input type="text" id="email-domain" placeholder="example.com" class="form-control">
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate Email</button>
            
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
  const domainInput = document.getElementById("email-domain");
  const resultDisplay = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  generateBtn.addEventListener("click", () => {
    const domain = domainInput.value.trim() || getRandomDomain();
    const user = Math.random().toString(36).substring(2, 10);
    const email = `${user}@${domain}`;
    resultDisplay.textContent = email;

    if (window.addToHistory) window.addToHistory("Email", email);
  });

  copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;
    if (!text || text === "Click Generate") return;

    navigator.clipboard.writeText(text);

    if (window.showToast) {
      window.showToast("Email copied!", "success");
    } else {
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      }, 2000);
    }
  });
}

function getRandomDomain() {
  const domains = [
    "gmail.com",
    "yahoo.com",
    "outlook.com",
    "hotmail.com",
    "example.org",
    "test.net",
  ];
  return domains[Math.floor(Math.random() * domains.length)];
}
