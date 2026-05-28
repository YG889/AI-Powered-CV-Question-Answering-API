"use client";

import { useState } from "react";
import { UploadResponse, EvidenceChunk } from "@/lib/api";
import CandidateSummary from "./CandidateSummary";
import ChatPanel from "./ChatPanel";
import EvidencePanel from "./EvidencePanel";
import JobMatchPanel from "./JobMatchPanel";

interface Props {
  uploadData: UploadResponse;
  onReset: () => void;
}

type ActiveTab = "chat" | "jobmatch";

export default function Dashboard({ uploadData, onReset }: Props) {
  const [activeChunks, setActiveChunks] = useState<EvidenceChunk[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>("chat");

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Top Nav */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-screen-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm">CV Screener</span>
            <span className="text-slate-600 text-sm">/</span>
            <span className="text-slate-400 text-sm truncate max-w-48">{uploadData.fileName}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
              {uploadData.chunkCount} chunks indexed
            </div>

            <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              <span className="text-green-400 text-xs">Ready</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-screen-2xl mx-auto w-full px-6 py-6 grid grid-cols-12 gap-5">
        {/* Left Panel: Candidate Summary */}
        <aside className="col-span-3 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 overflow-y-auto max-h-[calc(100vh-8rem)]">
          <CandidateSummary
            summary={uploadData.summary}
            fileName={uploadData.fileName}
            onReset={onReset}
          />
        </aside>

        {/* Center Panel: Chat + Job Match */}
        <main className="col-span-6 flex flex-col gap-4">
          {/* Tab switcher */}
          <div className="flex gap-1 bg-slate-900/60 border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setActiveTab("chat")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "chat"
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              Candidate Q&A
            </button>
            <button
              onClick={() => setActiveTab("jobmatch")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "jobmatch"
                  ? "bg-violet-600 text-white shadow-lg"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Job Matching
            </button>
          </div>

          {/* Panel content */}
          <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 overflow-y-auto max-h-[calc(100vh-12rem)]">
            {activeTab === "chat" ? (
              <ChatPanel
                sessionId={uploadData.sessionId}
                onChunksUpdate={setActiveChunks}
              />
            ) : (
              <JobMatchPanel sessionId={uploadData.sessionId} />
            )}
          </div>
        </main>

        {/* Right Panel: Evidence Chunks */}
        <aside className="col-span-3 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 overflow-y-auto max-h-[calc(100vh-8rem)]">
          <EvidencePanel chunks={activeChunks} />
        </aside>
      </div>
    </div>
  );
}
