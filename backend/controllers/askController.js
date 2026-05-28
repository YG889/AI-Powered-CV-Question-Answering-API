const { retrieveChunks } = require("../services/ragService");
const { answerQuestion } = require("../services/aiService");

/**
 * POST /api/ask
 * Answer a question about the candidate using RAG
 */
async function askQuestion(req, res) {
  const { sessionId, question } = req.body;

  if (!sessionId) {
    return res.status(400).json({ error: "sessionId is required." });
  }

  if (!question || question.trim().length === 0) {
    return res.status(400).json({ error: "Question cannot be empty." });
  }

  if (question.trim().length > 500) {
    return res.status(400).json({ error: "Question is too long. Please keep it under 500 characters." });
  }

  try {
    console.log(`[Ask] Session: ${sessionId} | Question: ${question}`);

    // Retrieve relevant chunks
    const chunks = await retrieveChunks(sessionId, question, 4);

    if (chunks.length === 0) {
      return res.status(200).json({
        answer: "Not found in candidate CV.",
        chunks: [],
      });
    }

    // Generate answer
    const answer = await answerQuestion(question, chunks);

    console.log(`[Ask] Answer generated for session: ${sessionId}`);

    return res.status(200).json({
      answer,
      chunks: chunks.map((c) => ({
        content: c.content,
        score: Math.round(c.score * 100) / 100,
        chunkIndex: c.chunkIndex,
      })),
    });
  } catch (error) {
    console.error(`[Ask] Error:`, error.message);
    return res.status(500).json({ error: error.message });
  }
}

module.exports = { askQuestion };
