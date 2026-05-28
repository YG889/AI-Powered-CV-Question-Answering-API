"use client";

import { useState, useCallback } from "react";
import { uploadCV, UploadResponse } from "@/lib/api";

interface UploadScreenProps {
  onUploadComplete: (data: UploadResponse) => void;
}

export default function UploadScreen({ onUploadComplete }: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStage, setUploadStage] = useState("");
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const handleFile = useCallback(
    async (file: File) => {
      if (file.type !== "application/pdf") {
        setError("Please upload a PDF file only.");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setError("File size must be under 10MB.");
        return;
      }

      setError("");
      setIsUploading(true);
      setProgress(10);
      setUploadStage("Uploading CV...");

      try {
        // Simulate progress stages
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev < 40) return prev + 5;
            return prev;
          });
        }, 300);

        setTimeout(() => {
          setUploadStage("Parsing PDF content...");
          setProgress(40);
        }, 800);

        setTimeout(() => {
          setUploadStage("Creating embeddings...");
          setProgress(60);
        }, 2000);

        setTimeout(() => {
          setUploadStage("Building vector database...");
          setProgress(75);
        }, 3500);

        setTimeout(() => {
          setUploadStage("Generating candidate summary...");
          setProgress(88);
        }, 5000);

        const result = await uploadCV(file);
        clearInterval(progressInterval);
        setProgress(100);
        setUploadStage("Complete!");

        setTimeout(() => {
          onUploadComplete(result);
        }, 500);
      } catch (err: unknown) {
        setIsUploading(false);
        setProgress(0);
        setUploadStage("");
        setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
      }
    },
    [onUploadComplete]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-6">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            <span className="text-indigo-300 text-sm font-medium">AI-Powered Recruitment</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            CV Screener
          </h1>
          <p className="text-slate-400 text-lg">
            Upload a candidate&apos;s CV to unlock AI-powered insights, Q&amp;A, and job matching
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
          {!isUploading ? (
            <>
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 cursor-pointer group ${
                  isDragging
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-slate-600 hover:border-indigo-500/60 hover:bg-slate-800/50"
                }`}
                onClick={() => document.getElementById("fileInput")?.click()}
              >
                <input
                  id="fileInput"
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={handleFileInput}
                />

                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  isDragging ? "bg-indigo-500/20 scale-110" : "bg-slate-800 group-hover:bg-slate-700"
                }`}>
                  <svg className={`w-8 h-8 transition-colors ${isDragging ? "text-indigo-400" : "text-slate-400 group-hover:text-indigo-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>

                <p className="text-white font-semibold text-lg mb-1">
                  {isDragging ? "Drop your CV here" : "Drag & drop your CV"}
                </p>
                <p className="text-slate-400 text-sm mb-4">or click to browse files</p>
                <span className="inline-block bg-slate-800 border border-slate-600 text-slate-300 text-xs px-3 py-1 rounded-full">
                  PDF only · Max 10MB
                </span>
              </div>

              {error && (
                <div className="mt-4 flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {/* Features */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { icon: "🧠", label: "AI Q&A", desc: "Ask anything about the candidate" },
                  { icon: "📊", label: "Job Match", desc: "Score against job descriptions" },
                  { icon: "📋", label: "Summary", desc: "Auto-generated profile" },
                ].map((f) => (
                  <div key={f.label} className="text-center p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <div className="text-2xl mb-1">{f.icon}</div>
                    <div className="text-white text-xs font-semibold">{f.label}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{f.desc}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Loading State */
            <div className="py-8 text-center">
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <div className="absolute inset-0 rounded-full border-4 border-slate-700" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"
                  style={{ animationDuration: "1s" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-indigo-400 font-bold text-sm">{progress}%</span>
                </div>
              </div>

              <p className="text-white font-semibold text-lg mb-2">{uploadStage}</p>
              <p className="text-slate-400 text-sm mb-6">This may take a moment...</p>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Stage indicators */}
              <div className="mt-6 space-y-2">
                {[
                  { label: "PDF Parsing", threshold: 40 },
                  { label: "Embedding Creation", threshold: 75 },
                  { label: "Summary Generation", threshold: 95 },
                ].map((stage) => (
                  <div key={stage.label} className="flex items-center gap-3 text-sm">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      progress >= stage.threshold
                        ? "bg-green-500"
                        : progress >= stage.threshold - 35
                        ? "bg-indigo-500 animate-pulse"
                        : "bg-slate-700"
                    }`}>
                      {progress >= stage.threshold && (
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={progress >= stage.threshold ? "text-green-400" : "text-slate-500"}>
                      {stage.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
