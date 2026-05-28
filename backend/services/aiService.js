const { ChatOpenAI } = require("@langchain/openai");
const {
  QA_SYSTEM_PROMPT,
  SUMMARY_SYSTEM_PROMPT,
  JOB_MATCH_SYSTEM_PROMPT,
} = require("../prompts/cvPrompts");

const getLLM = () =>
  new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    modelName: "gpt-4o-mini",
    temperature: 0.1,
  });

/**
 * Answer a question about the candidate using retrieved CV chunks
 * @param {string} question - User's question
 * @param {Array} chunks - Retrieved CV chunks
 * @returns {Promise<string>} - AI answer
 */
async function answerQuestion(question, chunks) {
  const llm = getLLM();

  const context = chunks.map((c) => c.content).join("\n\n---\n\n");

  const systemMessage = QA_SYSTEM_PROMPT.replace("{context}", context);

  const response = await llm.invoke([
    { role: "system", content: systemMessage },
    {
      role: "user",
      content: `Question about the candidate: ${question}\n\nPlease answer based strictly on the CV content provided above.`,
    },
  ]);

  return response.content;
}

/**
 * Generate a professional candidate summary from CV text
 * @param {string} cvText - Full CV text
 * @returns {Promise<Object>} - Structured summary object
 */
async function generateSummary(cvText) {
  const llm = getLLM();

  // Truncate to avoid token limits
  const truncatedText = cvText.substring(0, 6000);

  const response = await llm.invoke([
    { role: "system", content: SUMMARY_SYSTEM_PROMPT },
    {
      role: "user",
      content: `Please analyze this CV and return the structured JSON summary:\n\n${truncatedText}`,
    },
  ]);

  const content = response.content;

  // Extract JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse summary response as JSON");
  }

  return JSON.parse(jsonMatch[0]);
}

/**
 * Match CV against a job description
 * @param {string} cvContent - CV text content
 * @param {string} jobDescription - Job description text
 * @returns {Promise<Object>} - Match analysis object
 */
async function matchJobDescription(cvContent, jobDescription) {
  const llm = getLLM();

  const truncatedCV = cvContent.substring(0, 4000);
  const truncatedJD = jobDescription.substring(0, 2000);

  const response = await llm.invoke([
    { role: "system", content: JOB_MATCH_SYSTEM_PROMPT },
    {
      role: "user",
      content: `CV Content:\n${truncatedCV}\n\n---\n\nJob Description:\n${truncatedJD}\n\nPlease analyze the compatibility and return the JSON result.`,
    },
  ]);

  const content = response.content;

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse job match response as JSON");
  }

  return JSON.parse(jsonMatch[0]);
}

module.exports = { answerQuestion, generateSummary, matchJobDescription };
