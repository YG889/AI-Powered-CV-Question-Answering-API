const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface UploadResponse {
  success: boolean;
  sessionId: string;
  chunkCount: number;
  fileName: string;
  summary: CandidateSummary;
}

export interface CandidateSummary {
  name: string;
  title: string;
  yearsOfExperience: string;
  keySkills: string[];
  previousCompanies: string[];
  education: { degree: string; institution: string; year: string }[];
  strengths: string[];
  summary: string;
}

export interface EvidenceChunk {
  content: string;
  score: number;
  chunkIndex: number;
}

export interface AskResponse {
  answer: string;
  chunks: EvidenceChunk[];
}

export interface JobMatchResponse {
  success: boolean;
  matchScore: number;
  strengths: string[];
  missingSkills: string[];
  recommendation: string;
  reasoning: string;
}

export async function uploadCV(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("cv", file);

  const response = await fetch(`${API_BASE}/api/upload-cv`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to upload CV");
  }

  return data;
}

export async function askQuestion(
  sessionId: string,
  question: string
): Promise<AskResponse> {
  const response = await fetch(`${API_BASE}/api/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, question }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to get answer");
  }

  return data;
}

export async function matchJob(
  sessionId: string,
  jobDescription: string
): Promise<JobMatchResponse> {
  const response = await fetch(`${API_BASE}/api/match-job`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, jobDescription }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to match job description");
  }

  return data;
}
