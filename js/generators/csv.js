export function render() {
  return `
        <div class="generator-card" style="max-width: 1200px;">
            <div class="control-group" style="display: flex; gap: 1rem; align-items: flex-end; margin-bottom: 2rem;">
                <div style="flex: 1;">
                    <label for="preset-select">Load Preset:</label>
                    <select id="preset-select" class="form-control">
                        <option value="">-- Select a Preset --</option>
                        <option value="users">Users Table</option>
                        <option value="products">Products Table</option>
                        <option value="orders">Orders Table</option>
                    </select>
                </div>
                <div style="flex: 1;">
                    <label for="table-name">Table Name:</label>
                    <input type="text" id="table-name" value="my_table" class="form-control">
                </div>
                <div style="width: 150px;">
                    <label for="rows-count">Rows:</label>
                    <input type="number" id="rows-count" value="10" min="1" max="1000" class="form-control">
                </div>
            </div>
            
            <div class="control-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <label>Columns Configuration:</label>
                    <button id="clear-all-btn" class="btn-text" style="color: var(--danger); font-size: 0.8rem;">
                        <i class="fa-solid fa-trash-can"></i> Clear All
                    </button>
                </div>
                <div id="columns-container" style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1rem;">
                    <!-- Dynamic Columns -->
                </div>
                <button id="add-col-btn" class="btn-primary" style="background: var(--bg-card); border: 1px dashed var(--primary); color: var(--primary); width: 100%;">
                    <i class="fa-solid fa-plus"></i> Add Column
                </button>
            </div>
            
            <div class="button-group" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem;">
                <div class="btn-group-wrapper" style="display: flex; gap: 0.5rem;">
                    <button id="generate-csv-btn" class="btn-primary" style="flex: 1;">
                        <i class="fa-solid fa-file-csv"></i> CSV
                    </button>
                    <button class="icon-btn copy-btn" data-format="csv" title="Copy CSV"><i class="fa-regular fa-copy"></i></button>
                </div>
                
                <div class="btn-group-wrapper" style="display: flex; gap: 0.5rem;">
                    <button id="generate-json-btn" class="btn-primary" style="flex: 1; background: var(--accent);">
                        <i class="fa-solid fa-file-code"></i> JSON
                    </button>
                    <button class="icon-btn copy-btn" data-format="json" title="Copy JSON"><i class="fa-regular fa-copy"></i></button>
                </div>
                
                <div class="btn-group-wrapper" style="display: flex; gap: 0.5rem;">
                    <button id="generate-sql-btn" class="btn-primary" style="flex: 1; background: #0ea5e9;">
                        <i class="fa-solid fa-database"></i> SQL
                    </button>
                    <button class="icon-btn copy-btn" data-format="sql" title="Copy SQL"><i class="fa-regular fa-copy"></i></button>
                </div>
                
                <div class="btn-group-wrapper" style="display: flex; gap: 0.5rem;">
                    <button id="generate-xml-btn" class="btn-primary" style="flex: 1; background: #ea580c;">
                        <i class="fa-solid fa-file-code"></i> XML
                    </button>
                    <button class="icon-btn copy-btn" data-format="xml" title="Copy XML"><i class="fa-regular fa-copy"></i></button>
                </div>
            </div>
            
            <div class="result-container" style="margin-top: 2rem;">
                <div id="result-preview" style="overflow-x: auto; border: 1px solid var(--border); border-radius: 0.5rem; max-height: 500px; background: var(--bg-card);">
                    <table class="preview-table">
                        <thead>
                            <tr id="preview-header"></tr>
                        </thead>
                        <tbody id="preview-body">
                            <tr><td style="padding: 1rem; color: var(--text-secondary);">Add columns to see data.</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

export function init() {
  // Elements
  const generateCsvBtn = document.getElementById("generate-csv-btn");
  const generateJsonBtn = document.getElementById("generate-json-btn");
  const generateSqlBtn = document.getElementById("generate-sql-btn");
  const generateXmlBtn = document.getElementById("generate-xml-btn");
  const addColBtn = document.getElementById("add-col-btn");
  const clearAllBtn = document.getElementById("clear-all-btn");
  const columnsContainer = document.getElementById("columns-container");
  const rowsInput = document.getElementById("rows-count");
  const tableNameInput = document.getElementById("table-name");
  const presetSelect = document.getElementById("preset-select");
  const previewHeader = document.getElementById("preview-header");
  const previewBody = document.getElementById("preview-body");
  const copyBtns = document.querySelectorAll(".copy-btn");

  // State
  let columns = [
    { name: "id", type: "id", custom: "", min: 1, max: 1000, nullChance: 0 },
    { name: "full_name", type: "name", custom: "", nullChance: 0 },
    { name: "email", type: "email", custom: "", nullChance: 5 },
  ];

  let debounceTimer;

  // Presets
  const presets = {
    users: [
      { name: "user_id", type: "id", nullChance: 0 },
      { name: "username", type: "username", nullChance: 0 },
      { name: "email", type: "email", nullChance: 0 },
      { name: "ip_address", type: "ip", nullChance: 10 },
      { name: "country", type: "country", nullChance: 0 },
      { name: "is_active", type: "boolean", nullChance: 0 },
    ],
    products: [
      { name: "product_id", type: "id", nullChance: 0 },
      {
        name: "product_name",
        type: "custom",
        custom:
          "Laptop, Mouse, Keyboard, Monitor, Headset, Webcam, Printer, Router",
        nullChance: 0,
      },
      { name: "price", type: "float", min: 10, max: 2000, nullChance: 0 },
      { name: "stock", type: "integer", min: 0, max: 500, nullChance: 5 },
      { name: "sku", type: "guid", nullChance: 0 },
    ],
    orders: [
      { name: "order_id", type: "id", nullChance: 0 },
      { name: "customer_id", type: "integer", min: 1, max: 100, nullChance: 0 },
      { name: "order_date", type: "date", nullChance: 0 },
      {
        name: "total_amount",
        type: "float",
        min: 20,
        max: 5000,
        nullChance: 0,
      },
      { name: "shipping_address", type: "street", nullChance: 10 },
    ],
  };

  // Render Logic
  function renderColumns() {
    columnsContainer.innerHTML = "";
    columns.forEach((col, index) => {
      const div = document.createElement("div");
      div.className = "column-row";
      div.style.display = "flex";
      div.style.flexDirection = "column";
      div.style.gap = "0.5rem";
      div.style.padding = "1rem";
      div.style.border = "1px solid var(--border)";
      div.style.borderRadius = "0.5rem";
      div.style.background = "var(--bg-dark)";
      div.style.transition = "all 0.2s";

      const topRow = document.createElement("div");
      topRow.style.display = "flex";
      topRow.style.gap = "0.5rem";
      topRow.style.alignItems = "center";

      // Reorder Buttons
      const moveControls = `
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <button class="icon-btn move-up" data-index="${index}" style="font-size: 0.6rem; padding: 2px; height: auto;" ${
        index === 0 ? "disabled" : ""
      }><i class="fa-solid fa-chevron-up"></i></button>
                    <button class="icon-btn move-down" data-index="${index}" style="font-size: 0.6rem; padding: 2px; height: auto;" ${
        index === columns.length - 1 ? "disabled" : ""
      }><i class="fa-solid fa-chevron-down"></i></button>
                </div>
            `;

      topRow.innerHTML = `
                ${moveControls}
                <input type="text" value="${
                  col.name
                }" class="form-control col-name" data-index="${index}" placeholder="Column Name" style="flex: 2;">
                <select class="form-control col-type" data-index="${index}" style="flex: 2;">
                    <optgroup label="Basic">
                        <option value="id" ${
                          col.type === "id" ? "selected" : ""
                        }>ID (Auto-Inc)</option>
                        <option value="name" ${
                          col.type === "name" ? "selected" : ""
                        }>Full Name</option>
                        <option value="email" ${
                          col.type === "email" ? "selected" : ""
                        }>Email</option>
                        <option value="boolean" ${
                          col.type === "boolean" ? "selected" : ""
                        }>Boolean</option>
                        <option value="date" ${
                          col.type === "date" ? "selected" : ""
                        }>Date</option>
                        <option value="guid" ${
                          col.type === "guid" ? "selected" : ""
                        }>GUID</option>
                    </optgroup>
                    <optgroup label="Numbers">
                        <option value="integer" ${
                          col.type === "integer" ? "selected" : ""
                        }>Integer</option>
                        <option value="float" ${
                          col.type === "float" ? "selected" : ""
                        }>Float (Price)</option>
                    </optgroup>
                    <optgroup label="Location">
                        <option value="country" ${
                          col.type === "country" ? "selected" : ""
                        }>Country</option>
                        <option value="city" ${
                          col.type === "city" ? "selected" : ""
                        }>City</option>
                        <option value="street" ${
                          col.type === "street" ? "selected" : ""
                        }>Street Address</option>
                        <option value="zip" ${
                          col.type === "zip" ? "selected" : ""
                        }>Zip Code</option>
                        <option value="latlong" ${
                          col.type === "latlong" ? "selected" : ""
                        }>Lat, Long</option>
                    </optgroup>
                    <optgroup label="Finance">
                        <option value="cc" ${
                          col.type === "cc" ? "selected" : ""
                        }>Credit Card</option>
                        <option value="iban" ${
                          col.type === "iban" ? "selected" : ""
                        }>IBAN</option>
                        <option value="currency" ${
                          col.type === "currency" ? "selected" : ""
                        }>Currency Code</option>
                    </optgroup>
                    <optgroup label="Internet">
                        <option value="ip" ${
                          col.type === "ip" ? "selected" : ""
                        }>IP Address</option>
                        <option value="url" ${
                          col.type === "url" ? "selected" : ""
                        }>URL</option>
                        <option value="mac" ${
                          col.type === "mac" ? "selected" : ""
                        }>MAC Address</option>
                    </optgroup>
                    <optgroup label="Other">
                        <option value="phone" ${
                          col.type === "phone" ? "selected" : ""
                        }>Phone Number</option>
                        <option value="job" ${
                          col.type === "job" ? "selected" : ""
                        }>Job Title</option>
                        <option value="company" ${
                          col.type === "company" ? "selected" : ""
                        }>Company</option>
                        <option value="custom" ${
                          col.type === "custom" ? "selected" : ""
                        }>Custom List</option>
                    </optgroup>
                </select>
                <div style="flex: 1; display: flex; align-items: center; gap: 0.25rem;" title="Probability of Null/Empty value (0-100%)">
                    <label style="font-size: 0.7rem; color: var(--text-secondary);">Null%</label>
                    <input type="number" class="form-control col-null" data-index="${index}" value="${
        col.nullChance || 0
      }" min="0" max="100">
                </div>
                <button class="icon-btn remove-col" data-index="${index}" style="color: var(--danger);"><i class="fa-solid fa-trash"></i></button>
            `;

      div.appendChild(topRow);

      // Conditional Inputs
      const configRow = document.createElement("div");
      configRow.style.display = "flex";
      configRow.style.gap = "1rem";
      configRow.style.marginTop = "0.5rem";

      if (col.type === "custom") {
        configRow.innerHTML = `
                    <input type="text" class="form-control col-custom" data-index="${index}" 
                        placeholder="Values separated by comma (e.g. Red, Green, Blue)" 
                        value="${col.custom || ""}" style="width: 100%;">
                `;
      } else if (col.type === "integer" || col.type === "float") {
        configRow.innerHTML = `
                    <div style="flex: 1;">
                        <label style="font-size: 0.7rem; color: var(--text-secondary);">Min</label>
                        <input type="number" class="form-control col-min" data-index="${index}" value="${
          col.min || 0
        }">
                    </div>
                    <div style="flex: 1;">
                        <label style="font-size: 0.7rem; color: var(--text-secondary);">Max</label>
                        <input type="number" class="form-control col-max" data-index="${index}" value="${
          col.max || 100
        }">
                    </div>
                `;
      }

      if (configRow.innerHTML) div.appendChild(configRow);
      columnsContainer.appendChild(div);
    });

    attachListeners();
    triggerPreviewUpdate();
  }

  function attachListeners() {
    // Inputs
    document.querySelectorAll(".col-name").forEach((el) =>
      el.addEventListener("input", (e) => {
        columns[e.target.dataset.index].name = e.target.value;
        triggerPreviewUpdate();
      })
    );
    document.querySelectorAll(".col-type").forEach((el) =>
      el.addEventListener("change", (e) => {
        const idx = e.target.dataset.index;
        columns[idx].type = e.target.value;
        // Defaults
        if (columns[idx].type === "integer") {
          columns[idx].min = 0;
          columns[idx].max = 100;
        }
        if (columns[idx].type === "float") {
          columns[idx].min = 0;
          columns[idx].max = 1000;
        }
        renderColumns();
      })
    );
    document.querySelectorAll(".col-custom").forEach((el) =>
      el.addEventListener("input", (e) => {
        columns[e.target.dataset.index].custom = e.target.value;
        triggerPreviewUpdate();
      })
    );
    document.querySelectorAll(".col-min").forEach((el) =>
      el.addEventListener("input", (e) => {
        columns[e.target.dataset.index].min = parseFloat(e.target.value);
        triggerPreviewUpdate();
      })
    );
    document.querySelectorAll(".col-max").forEach((el) =>
      el.addEventListener("input", (e) => {
        columns[e.target.dataset.index].max = parseFloat(e.target.value);
        triggerPreviewUpdate();
      })
    );
    document.querySelectorAll(".col-null").forEach((el) =>
      el.addEventListener("input", (e) => {
        columns[e.target.dataset.index].nullChance = parseInt(e.target.value);
        triggerPreviewUpdate();
      })
    );

    // Actions
    document.querySelectorAll(".remove-col").forEach((el) =>
      el.addEventListener("click", (e) => {
        columns.splice(parseInt(e.currentTarget.dataset.index), 1);
        renderColumns();
      })
    );

    document.querySelectorAll(".move-up").forEach((el) =>
      el.addEventListener("click", (e) => {
        const idx = parseInt(e.currentTarget.dataset.index);
        if (idx > 0) {
          [columns[idx], columns[idx - 1]] = [columns[idx - 1], columns[idx]];
          renderColumns();
        }
      })
    );

    document.querySelectorAll(".move-down").forEach((el) =>
      el.addEventListener("click", (e) => {
        const idx = parseInt(e.currentTarget.dataset.index);
        if (idx < columns.length - 1) {
          [columns[idx], columns[idx + 1]] = [columns[idx + 1], columns[idx]];
          renderColumns();
        }
      })
    );
  }

  // Global Listeners
  addColBtn.addEventListener("click", () => {
    columns.push({ name: "new_col", type: "name", custom: "", nullChance: 0 });
    renderColumns();
  });

  clearAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all columns?")) {
      columns = [];
      renderColumns();
    }
  });

  presetSelect.addEventListener("change", () => {
    const key = presetSelect.value;
    if (presets[key]) {
      columns = JSON.parse(JSON.stringify(presets[key]));
      tableNameInput.value = key;
      renderColumns();
    }
  });

  rowsInput.addEventListener("input", triggerPreviewUpdate);

  // Data Generation
  function generateData(rows) {
    const data = [];
    const firstNames = [
      "John",
      "Jane",
      "Mike",
      "Emily",
      "Chris",
      "Sarah",
      "David",
      "Laura",
      "Alex",
      "Sam",
    ];
    const lastNames = [
      "Smith",
      "Doe",
      "Johnson",
      "Williams",
      "Brown",
      "Jones",
      "Garcia",
      "Miller",
      "Davis",
      "Wilson",
    ];
    const countries = [
      "USA",
      "UK",
      "Canada",
      "Australia",
      "Germany",
      "France",
      "Japan",
      "Brazil",
      "Egypt",
    ];
    const cities = [
      "New York",
      "London",
      "Toronto",
      "Sydney",
      "Berlin",
      "Paris",
      "Tokyo",
      "Rio",
      "Cairo",
    ];
    const jobs = [
      "Developer",
      "Designer",
      "Manager",
      "Analyst",
      "Engineer",
      "Consultant",
      "Director",
      "Coordinator",
    ];
    const companies = [
      "TechCorp",
      "Innovate",
      "SoftSys",
      "DataFlow",
      "CloudNet",
      "SmartSol",
      "WebWorks",
    ];
    const streets = [
      "Main St",
      "Park Ave",
      "Broadway",
      "Oak Ln",
      "Pine St",
      "Maple Ave",
      "Cedar Rd",
      "Elm St",
    ];
    const currencies = [
      "USD",
      "EUR",
      "GBP",
      "JPY",
      "AUD",
      "CAD",
      "CHF",
      "CNY",
      "SEK",
      "NZD",
    ];

    for (let i = 1; i <= rows; i++) {
      let row = {};
      columns.forEach((col) => {
        if (Math.random() * 100 < (col.nullChance || 0)) {
          row[col.name] = null;
          return;
        }

        let val = "";
        switch (col.type) {
          case "id":
            val = i;
            break;
          case "name":
            val = `${getRandom(firstNames)} ${getRandom(lastNames)}`;
            break;
          case "username":
            val = `${getRandom(firstNames).toLowerCase()}${Math.floor(
              Math.random() * 100
            )}`;
            break;
          case "email":
            const f = getRandom(firstNames).toLowerCase();
            const l = getRandom(lastNames).toLowerCase();
            val = `${f}.${l}@example.com`;
            break;
          case "phone":
            val = `+1-${Math.floor(Math.random() * 900) + 100}-${
              Math.floor(Math.random() * 900) + 100
            }-${Math.floor(Math.random() * 9000) + 1000}`;
            break;
          case "job":
            val = getRandom(jobs);
            break;
          case "company":
            val = getRandom(companies);
            break;
          case "country":
            val = getRandom(countries);
            break;
          case "city":
            val = getRandom(cities);
            break;
          case "boolean":
            val = Math.random() > 0.5;
            break;
          case "date":
            val = new Date(Date.now() - Math.floor(Math.random() * 31536000000))
              .toISOString()
              .split("T")[0];
            break;
          case "guid":
            val = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
              /[xy]/g,
              (c) => {
                var r = (Math.random() * 16) | 0,
                  v = c == "x" ? r : (r & 0x3) | 0x8;
                return v.toString(16);
              }
            );
            break;
          case "integer":
            val =
              Math.floor(
                Math.random() * ((col.max || 100) - (col.min || 0) + 1)
              ) + (col.min || 0);
            break;
          case "float":
            val = (
              Math.random() * ((col.max || 1000) - (col.min || 0)) +
              (col.min || 0)
            ).toFixed(2);
            break;
          case "custom":
            const options = (col.custom || "")
              .split(",")
              .map((s) => s.trim())
              .filter((s) => s);
            val = options.length ? getRandom(options) : "";
            break;
          case "street":
            val = `${Math.floor(Math.random() * 999) + 1} ${getRandom(
              streets
            )}`;
            break;
          case "zip":
            val = Math.floor(Math.random() * 90000) + 10000;
            break;
          case "latlong":
            val = `${(Math.random() * 180 - 90).toFixed(6)}, ${(
              Math.random() * 360 -
              180
            ).toFixed(6)}`;
            break;
          case "cc":
            val = "";
            for (let k = 0; k < 16; k++) val += Math.floor(Math.random() * 10);
            break;
          case "iban":
            val = "XX";
            for (let k = 0; k < 22; k++) val += Math.floor(Math.random() * 10);
            break;
          case "currency":
            val = getRandom(currencies);
            break;
          case "ip":
            val = `${Math.floor(Math.random() * 255)}.${Math.floor(
              Math.random() * 255
            )}.${Math.floor(Math.random() * 255)}.${Math.floor(
              Math.random() * 255
            )}`;
            break;
          case "url":
            val = `https://www.${getRandom(companies).toLowerCase()}.com`;
            break;
          case "mac":
            val = "XX:XX:XX:XX:XX:XX".replace(
              /X/g,
              () => "0123456789ABCDEF"[Math.floor(Math.random() * 16)]
            );
            break;
        }
        row[col.name] = val;
      });
      data.push(row);
    }
    return data;
  }

  function triggerPreviewUpdate() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(updatePreview, 300);
  }

  function updatePreview() {
    if (columns.length === 0) {
      previewHeader.innerHTML = "";
      previewBody.innerHTML =
        '<tr><td style="padding: 1rem; color: var(--text-secondary);">No columns defined.</td></tr>';
      return;
    }

    const data = generateData(Math.min(10, parseInt(rowsInput.value)));

    previewHeader.innerHTML = columns.map((c) => `<th>${c.name}</th>`).join("");

    previewBody.innerHTML = data
      .map(
        (row) => `
            <tr>
                ${columns
                  .map((col) => {
                    const val = row[col.name];
                    const displayVal =
                      val === null
                        ? '<span class="null-value">null</span>'
                        : val;
                    return `<td>${displayVal}</td>`;
                  })
                  .join("")}
            </tr>
        `
      )
      .join("");
  }

  // Downloads
  function getCsvContent(data) {
    const headers = columns.map((c) => c.name).join(",");
    const csvRows = data.map((row) =>
      columns
        .map((col) => {
          const val = row[col.name];
          return val === null ? "" : JSON.stringify(val);
        })
        .join(",")
    );
    return [headers, ...csvRows].join("\n");
  }

  function getSqlContent(data) {
    const tableName = tableNameInput.value || "my_table";
    const cols = columns.map((c) => c.name).join(", ");
    return data
      .map((row) => {
        const values = columns
          .map((col) => {
            const val = row[col.name];
            if (val === null) return "NULL";
            if (typeof val === "number") return val;
            if (typeof val === "boolean") return val ? 1 : 0;
            return `'${String(val).replace(/'/g, "''")}'`;
          })
          .join(", ");
        return `INSERT INTO ${tableName} (${cols}) VALUES (${values});`;
      })
      .join("\n");
  }

  function getXmlContent(data) {
    const tableName = tableNameInput.value || "my_table";
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<${tableName}>\n`;
    data.forEach((row) => {
      xml += "  <row>\n";
      columns.forEach((col) => {
        const val = row[col.name];
        if (val !== null) {
          xml += `    <${col.name}>${val}</${col.name}>\n`;
        } else {
          xml += `    <${col.name} xsi:nil="true" />\n`;
        }
      });
      xml += "  </row>\n";
    });
    xml += `</${tableName}>`;
    return xml;
  }

  generateCsvBtn.addEventListener("click", () => {
    const data = generateData(parseInt(rowsInput.value));
    downloadFile(getCsvContent(data), "data.csv", "text/csv");
  });

  generateJsonBtn.addEventListener("click", () => {
    const data = generateData(parseInt(rowsInput.value));
    downloadFile(
      JSON.stringify(data, null, 2),
      "data.json",
      "application/json"
    );
  });

  generateSqlBtn.addEventListener("click", () => {
    const data = generateData(parseInt(rowsInput.value));
    downloadFile(getSqlContent(data), "data.sql", "text/plain");
  });

  generateXmlBtn.addEventListener("click", () => {
    const data = generateData(parseInt(rowsInput.value));
    downloadFile(getXmlContent(data), "data.xml", "text/xml");
  });

  // Copy to Clipboard
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const format = btn.dataset.format;
      const data = generateData(parseInt(rowsInput.value));
      let content = "";

      switch (format) {
        case "csv":
          content = getCsvContent(data);
          break;
        case "json":
          content = JSON.stringify(data, null, 2);
          break;
        case "sql":
          content = getSqlContent(data);
          break;
        case "xml":
          content = getXmlContent(data);
          break;
      }

      try {
        await navigator.clipboard.writeText(content);
        window.showToast("Copied to clipboard!", "success");
      } catch (err) {
        window.showToast("Failed to copy", "error");
      }
    });
  });

  // Initial Render
  renderColumns();
}

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type: `${type};charset=utf-8;` });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
