const { RecursiveCharacterTextSplitter } = require("langchain/text_splitter");
const { MemoryVectorStore } = require("langchain/vectorstores/memory");
const { OpenAIEmbeddings } = require("@langchain/openai");
const { Document } = require("@langchain/core/documents");

// In-memory store: sessionId -> vectorStore
const vectorStores = new Map();

/**
 * Build a RAG pipeline from CV text
 * @param {string} sessionId - Unique session identifier
 * @param {string} cvText - Full CV text content
 * @returns {Promise<number>} - Number of chunks created
 */
async function buildVectorStore(sessionId, cvText) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 800,
    chunkOverlap: 150,
    separators: ["\n\n", "\n", ". ", " ", ""],
  });

  const chunks = await splitter.splitText(cvText);

  const documents = chunks.map(
    (chunk, index) =>
      new Document({
        pageContent: chunk,
        metadata: { chunkIndex: index, source: "cv" },
      })
  );

  const embeddings = new OpenAIEmbeddings({
    openAIApiKey: process.env.OPENAI_API_KEY,
    modelName: "text-embedding-3-small",
  });

  const vectorStore = await MemoryVectorStore.fromDocuments(
    documents,
    embeddings
  );

  vectorStores.set(sessionId, vectorStore);

  return chunks.length;
}

/**
 * Retrieve relevant chunks for a query
 * @param {string} sessionId - Session identifier
 * @param {string} query - Search query
 * @param {number} k - Number of chunks to retrieve
 * @returns {Promise<Array>} - Retrieved documents
 */
async function retrieveChunks(sessionId, query, k = 4) {
  const vectorStore = vectorStores.get(sessionId);

  if (!vectorStore) {
    throw new Error("No CV data found for this session. Please upload a CV first.");
  }

  const results = await vectorStore.similaritySearchWithScore(query, k);

  return results.map(([doc, score]) => ({
    content: doc.pageContent,
    score: score,
    chunkIndex: doc.metadata.chunkIndex,
  }));
}

/**
 * Get all chunks for a session (for job matching)
 * @param {string} sessionId - Session identifier
 * @returns {Promise<string>} - All CV text combined
 */
async function getAllChunks(sessionId) {
  const vectorStore = vectorStores.get(sessionId);

  if (!vectorStore) {
    throw new Error("No CV data found for this session. Please upload a CV first.");
  }

  // Retrieve a broad set of chunks to cover the full CV
  const results = await vectorStore.similaritySearch("experience skills education", 20);
  return results.map((doc) => doc.pageContent).join("\n\n");
}

/**
 * Check if a session has a vector store
 * @param {string} sessionId
 * @returns {boolean}
 */
function hasSession(sessionId) {
  return vectorStores.has(sessionId);
}

/**
 * Clear a session's vector store
 * @param {string} sessionId
 */
function clearSession(sessionId) {
  vectorStores.delete(sessionId);
}

module.exports = {
  buildVectorStore,
  retrieveChunks,
  getAllChunks,
  hasSession,
  clearSession,
};
