export function render() {
  return `
        <div class="generator-card">
            <div class="control-group">
                <label for="qr-text">Text or URL:</label>
                <input type="text" id="qr-text" placeholder="https://example.com" class="form-control">
            </div>
            
            <button id="generate-btn" class="btn-primary">Generate QR Code</button>
            
            <div class="result-container" style="display: flex; justify-content: center; align-items: center; background: white; min-height: 200px;">
                <div id="qrcode"></div>
            </div>
        </div>
    `;
}

export function init() {
  const generateBtn = document.getElementById("generate-btn");
  const textInput = document.getElementById("qr-text");
  const qrContainer = document.getElementById("qrcode");

  generateBtn.addEventListener("click", () => {
    const text = textInput.value;
    if (!text) return;

    qrContainer.innerHTML = "";

    // Using the global QRCode library loaded in index.html
    // We need to check if it's loaded
    if (typeof QRCode === "undefined") {
      qrContainer.innerHTML =
        '<p style="color: red;">QR Library not loaded.</p>';
      return;
    }

    new QRCode(qrContainer, {
      text: text,
      width: 180,
      height: 180,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
  });
}
