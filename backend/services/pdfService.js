const { getDocumentProxy, extractText } = require("unpdf");
const fs = require("fs");

/**
 * Parse PDF file and extract text content
 * @param {string} filePath - Path to the PDF file
 * @returns {Promise<string>} - Extracted text content
 */
async function parsePDF(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    const uint8Array = new Uint8Array(buffer);

    const pdf = await getDocumentProxy(uint8Array);
    const { text } = await extractText(pdf, { mergePages: true });

    if (!text || text.trim().length === 0) {
      throw new Error("No text content could be extracted from the PDF.");
    }

    return text.trim();
  } catch (error) {
    throw new Error(`PDF parsing failed: ${error.message}`);
  }
}

module.exports = { parsePDF };
