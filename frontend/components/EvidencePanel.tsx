"use client";

import { useState } from "react";
import { EvidenceChunk } from "@/lib/api";

interface Props {
  chunks: EvidenceChunk[];
}

export default function EvidencePanel({ chunks }: Props) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  if (chunks.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-700/50 mb-4">
          <div className="w-8 h-8 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-white font-semibold text-sm">Evidence Chunks</h2>
            <p className="text-slate-500 text-xs">Retrieved CV passages</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-slate-400 text-sm font-medium">No evidence yet</p>
          <p className="text-slate-600 text-xs mt-1">
            Ask a question to see the CV passages used to generate the answer
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-700/50 mb-4">
        <div className="w-8 h-8 bg-amber-500/15 border border-amber-500/25 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-white font-semibold text-sm">Evidence Chunks</h2>
          <p className="text-slate-500 text-xs">{chunks.length} passages retrieved</p>
        </div>
        <div className="ml-auto bg-amber-500/10 border border-amber-500/20 rounded-full px-2.5 py-0.5">
          <span className="text-amber-400 text-xs font-medium">{chunks.length}</span>
        </div>
      </div>

      {/* Chunks */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-0">
        {chunks.map((chunk, index) => {
          const isExpanded = expandedIndex === index;
          const relevancePercent = Math.round((1 - chunk.score) * 100);

          return (
            <div
              key={index}
              className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                isExpanded
                  ? "border-amber-500/30 bg-amber-500/5"
                  : "border-slate-700/50 bg-slate-800/30 hover:border-slate-600"
              }`}
            >
              {/* Accordion header */}
              <button
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left"
              >
                <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isExpanded ? "bg-amber-500/20 text-amber-400" : "bg-slate-700 text-slate-400"
                }`}>
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-slate-300 text-xs truncate">
                    {chunk.content.substring(0, 60)}...
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Relevance score */}
                  <div className="flex items-center gap-1">
                    <div className="w-12 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
                        style={{ width: `${Math.min(relevancePercent, 100)}%` }}
                      />
                    </div>
                    <span className="text-slate-500 text-xs">{Math.min(relevancePercent, 100)}%</span>
                  </div>

                  <svg
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="px-4 pb-4">
                  <div className="border-t border-slate-700/50 pt-3">
                    <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">
                      {chunk.content}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-slate-600">
                      <span>Chunk #{chunk.chunkIndex + 1}</span>
                      <span>·</span>
                      <span>Similarity: {(1 - chunk.score).toFixed(3)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-4 pt-3 border-t border-slate-700/50">
        <p className="text-slate-600 text-xs text-center">
          These passages were retrieved from the CV to ground the AI answer
        </p>
      </div>
    </div>
  );
}
