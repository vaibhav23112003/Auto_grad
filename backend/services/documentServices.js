const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

async function processDocument(filePath) {
  try {
    // Validate input file
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const fileExtension = path.extname(filePath).toLowerCase();
    
    // Process based on file extension
    if (fileExtension === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text.trim();
    } else if (fileExtension === '.txt') {
      const text = fs.readFileSync(filePath, 'utf8');
      return text.trim();
    } else {
      throw new Error(`Unsupported file type: ${fileExtension}. Please submit a PDF or TXT file.`);
    }

  } catch (error) {
    console.error('Detailed Document Processing Error:', error);
    
    if (error.code === 'ENOENT') {
      throw new Error(`File not found: ${filePath}`);
    }
    
    throw error;
  }
}

module.exports = { processDocument };