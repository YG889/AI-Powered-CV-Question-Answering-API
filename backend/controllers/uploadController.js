const { v4: uuidv4 } = require("uuid");
const { parsePDF } = require("../services/pdfService");
const { buildVectorStore } = require("../services/ragService");
const { generateSummary } = require("../services/aiService");
const fs = require("fs");

/**
 * POST /api/upload-cv
 * Upload and process a CV PDF file
 */
async function uploadCV(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded. Please upload a PDF file." });
  }

  const filePath = req.file.path;

  try {
    // Step 1: Parse PDF
    console.log(`[Upload] Parsing PDF: ${req.file.originalname}`);
    const cvText = await parsePDF(filePath);

    if (cvText.length < 50) {
      return res.status(400).json({ error: "The PDF appears to be empty or unreadable." });
    }

    // Step 2: Create session
    const sessionId = uuidv4();

    // Step 3: Build vector store
    console.log(`[Upload] Building vector store for session: ${sessionId}`);
    const chunkCount = await buildVectorStore(sessionId, cvText);

    // Step 4: Generate candidate summary
    console.log(`[Upload] Generating candidate summary...`);
    const summary = await generateSummary(cvText);

    // Step 5: Clean up uploaded file
    fs.unlink(filePath, (err) => {
      if (err) console.warn(`[Upload] Could not delete temp file: ${filePath}`);
    });

    console.log(`[Upload] Success - Session: ${sessionId}, Chunks: ${chunkCount}`);

    return res.status(200).json({
      success: true,
      sessionId,
      chunkCount,
      summary,
      fileName: req.file.originalname,
    });
  } catch (error) {
    console.error(`[Upload] Error:`, error.message);

    // Clean up file on error
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.status(500).json({ error: error.message });
  }
}

module.exports = { uploadCV };
