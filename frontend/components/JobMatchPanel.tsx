"use client";

import { useState } from "react";
import { matchJob, JobMatchResponse } from "@/lib/api";

interface Props {
  sessionId: string;
}

const RECOMMENDATION_CONFIG: Record<string, { color: string; bg: string; border: string; icon: string }> = {
  "Strongly Recommend": {
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/25",
    icon: "⭐",
  },
  Recommend: {
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    icon: "✓",
  },
  Consider: {
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/25",
    icon: "~",
  },
  "Not Recommended": {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/25",
    icon: "✗",
  },
};

function ScoreRing({ score }: { score: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-28 h-28 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#1e293b" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="text-slate-400 text-xs">/ 100</span>
      </div>
    </div>
  );
}

export default function JobMatchPanel({ sessionId }: Props) {
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<JobMatchResponse | null>(null);
  const [error, setError] = useState("");

  const handleMatch = async () => {
    if (!jobDescription.trim() || isLoading) return;

    setError("");
    setIsLoading(true);
    setResult(null);

    try {
      const data = await matchJob(sessionId, jobDescription);
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to analyze job match.");
    } finally {
      setIsLoading(false);
    }
  };

  const recConfig = result
    ? RECOMMENDATION_CONFIG[result.recommendation] || RECOMMENDATION_CONFIG["Consider"]
    : null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-violet-500/15 border border-violet-500/25 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div>
          <h2 className="text-white font-semibold text-sm">Job Description Matching</h2>
          <p className="text-slate-500 text-xs">Analyze CV compatibility with a role</p>
        </div>
      </div>

      {/* Input */}
      <div>
        <label className="block text-slate-400 text-xs font-medium mb-2">
          Paste Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here — requirements, responsibilities, qualifications..."
          rows={5}
          className="w-full bg-slate-800 border border-slate-700 focus:border-violet-500/60 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm resize-none outline-none transition-colors"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-slate-600 text-xs">{jobDescription.length} characters</span>
          <button
            onClick={handleMatch}
            disabled={!jobDescription.trim() || isLoading || jobDescription.length < 50}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
          >
            {isLoading ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Analyze Match
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
          <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Results */}
      {result && recConfig && (
        <div className="space-y-4 animate-in fade-in duration-500">
          {/* Score + Recommendation */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center gap-6">
              <ScoreRing score={result.matchScore} />
              <div className="flex-1">
                <p className="text-slate-400 text-xs mb-1">Match Score</p>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      result.matchScore >= 75
                        ? "bg-green-500"
                        : result.matchScore >= 50
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${result.matchScore}%` }}
                  />
                </div>
                <div className={`inline-flex items-center gap-1.5 ${recConfig.bg} ${recConfig.border} border rounded-full px-3 py-1`}>
                  <span className="text-sm">{recConfig.icon}</span>
                  <span className={`${recConfig.color} text-xs font-semibold`}>
                    {result.recommendation}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Reasoning */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
            <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Assessment</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{result.reasoning}</p>
          </div>

          {/* Strengths & Missing Skills */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
              <h3 className="text-green-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Strengths
              </h3>
              <div className="space-y-1.5">
                {result.strengths.map((s) => (
                  <div key={s} className="flex items-start gap-1.5">
                    <div className="w-1 h-1 bg-green-400 rounded-full mt-1.5 flex-shrink-0" />
                    <span className="text-slate-300 text-xs">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
              <h3 className="text-red-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Gaps
              </h3>
              <div className="space-y-1.5">
                {result.missingSkills.length > 0 ? (
                  result.missingSkills.map((s) => (
                    <div key={s} className="flex items-start gap-1.5">
                      <div className="w-1 h-1 bg-red-400 rounded-full mt-1.5 flex-shrink-0" />
                      <span className="text-slate-300 text-xs">{s}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-xs">No significant gaps identified</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
