const { getAllChunks } = require("../services/ragService");
const { matchJobDescription } = require("../services/aiService");

/**
 * POST /api/match-job
 * Match CV against a job description
 */
async function matchJob(req, res) {
  const { sessionId, jobDescription } = req.body;

  if (!sessionId) {
    return res.status(400).json({ error: "sessionId is required." });
  }

  if (!jobDescription || jobDescription.trim().length === 0) {
    return res.status(400).json({ error: "Job description cannot be empty." });
  }

  if (jobDescription.trim().length < 50) {
    return res.status(400).json({ error: "Job description is too short. Please provide more details." });
  }

  try {
    console.log(`[Match] Session: ${sessionId} | JD length: ${jobDescription.length}`);

    // Get CV content
    const cvContent = await getAllChunks(sessionId);

    // Perform matching
    const matchResult = await matchJobDescription(cvContent, jobDescription);

    console.log(`[Match] Score: ${matchResult.matchScore}% for session: ${sessionId}`);

    return res.status(200).json({
      success: true,
      ...matchResult,
    });
  } catch (error) {
    console.error(`[Match] Error:`, error.message);
    return res.status(500).json({ error: error.message });
  }
}

module.exports = { matchJob };
