let csvData = null;
let parsedData = null;

// Element references
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const previewSection = document.getElementById('previewSection');
const previewTable = document.getElementById('previewTable');
const convertBtn = document.getElementById('convertBtn');

// Upload area drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// Click to upload
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

// Handle file upload
function handleFile(file) {
    if (!file.name.endsWith('.csv')) {
        alert('Harap upload file CSV!');
        return;
    }

    const reader = new FileReader();
    
    reader.onload = (e) => {
        csvData = e.target.result;
        parseCSV(csvData);
        showPreview();
    };
    
    reader.readAsText(file);
}

// Parse CSV data
function parseCSV(csv) {
    const lines = csv.split('\n').filter(line => line.trim() !== '');
    
    parsedData = lines.map(line => {
        // Handle CSV with quotes
        const result = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        
        result.push(current.trim());
        return result;
    });
}

// Show preview table
function showPreview() {
    if (!parsedData || parsedData.length === 0) return;
    
    previewTable.innerHTML = '';
    
    // Create header row
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    parsedData[0].forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    previewTable.appendChild(thead);
    
    // Create body rows (show first 10 rows)
    const tbody = document.createElement('tbody');
    const rowsToShow = Math.min(10, parsedData.length);
    
    for (let i = 1; i < rowsToShow; i++) {
        const tr = document.createElement('tr');
        
        parsedData[i].forEach(cell => {
            const td = document.createElement('td');
            td.textContent = cell;
            tr.appendChild(td);
        });
        
        tbody.appendChild(tr);
    }
    
    previewTable.appendChild(tbody);
    
    // Show preview section
    previewSection.style.display = 'block';
    previewSection.scrollIntoView({ behavior: 'smooth' });
}

// Convert to Excel
convertBtn.addEventListener('click', () => {
    if (!parsedData) {
        alert('Tidak ada data untuk dikonversi!');
        return;
    }
    
    // Get options
    const options = {
        autoWidth: document.getElementById('autoWidth').checked,
        headerBold: document.getElementById('headerBold').checked,
        headerColor: document.getElementById('headerColor').checked,
        tableBorder: document.getElementById('tableBorder').checked,
        freezeHeader: document.getElementById('freezeHeader').checked
    };
    
    convertToExcel(parsedData, options);
});

function convertToExcel(data, options) {
    // Create workbook
    const wb = XLSX.utils.book_new();
    
    // Create worksheet from array
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Get range
    const range = XLSX.utils.decode_range(ws['!ref']);
    
    // Auto width columns
    if (options.autoWidth) {
        const colWidths = [];
        
        for (let C = range.s.c; C <= range.e.c; ++C) {
            let maxWidth = 10;
            
            for (let R = range.s.r; R <= range.e.r; ++R) {
                const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
                const cell = ws[cellAddress];
                
                if (cell && cell.v) {
                    const cellLength = cell.v.toString().length;
                    maxWidth = Math.max(maxWidth, cellLength + 2);
                }
            }
            
            colWidths.push({ wch: Math.min(maxWidth, 50) });
        }
        
        ws['!cols'] = colWidths;
    }
    
    // Freeze header
    if (options.freezeHeader) {
        ws['!freeze'] = { xSplit: 0, ySplit: 1 };
    }
    
    // Style header and cells
    for (let C = range.s.c; C <= range.e.c; ++C) {
        for (let R = range.s.r; R <= range.e.r; ++R) {
            const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
            
            if (!ws[cellAddress]) continue;
            
            // Initialize cell style
            if (!ws[cellAddress].s) ws[cellAddress].s = {};
            
            // Header styling
            if (R === 0) {
                if (options.headerBold) {
                    ws[cellAddress].s.font = { bold: true, sz: 12 };
                }
                
                if (options.headerColor) {
                    ws[cellAddress].s.fill = {
                        fgColor: { rgb: "4472C4" }
                    };
                    ws[cellAddress].s.font = { 
                        bold: true, 
                        color: { rgb: "FFFFFF" },
                        sz: 12
                    };
                }
                
                ws[cellAddress].s.alignment = { 
                    horizontal: "center", 
                    vertical: "center" 
                };
            }
            
            // Add borders
            if (options.tableBorder) {
                const borderStyle = {
                    style: "thin",
                    color: { rgb: "000000" }
                };
                
                ws[cellAddress].s.border = {
                    top: borderStyle,
                    bottom: borderStyle,
                    left: borderStyle,
                    right: borderStyle
                };
            }
        }
    }
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    
    // Generate file name
    const fileName = `converted_${new Date().getTime()}.xlsx`;
    
    // Write file
    XLSX.writeFile(wb, fileName, { 
        bookType: 'xlsx',
        type: 'binary',
        cellStyles: true
    });
    
    // Show success message
    showSuccessMessage();
}

function showSuccessMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    message.textContent = '✓ File Excel berhasil diunduh!';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
