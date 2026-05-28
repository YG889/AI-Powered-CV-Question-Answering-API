"use client";

import { CandidateSummary as SummaryType } from "@/lib/api";

interface Props {
  summary: SummaryType;
  fileName: string;
  onReset: () => void;
}

export default function CandidateSummary({ summary, fileName, onReset }: Props) {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl p-5 text-white">
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold">
            {summary.name !== "Not specified"
              ? summary.name.charAt(0).toUpperCase()
              : "?"}
          </div>
          <button
            onClick={onReset}
            className="text-white/60 hover:text-white text-xs flex items-center gap-1 transition-colors"
            title="Upload new CV"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            New CV
          </button>
        </div>
        <h2 className="font-bold text-lg leading-tight">{summary.name}</h2>
        <p className="text-white/80 text-sm">{summary.title}</p>
        <div className="mt-2 flex items-center gap-1.5 text-white/70 text-xs">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {summary.yearsOfExperience}
        </div>
      </div>

      {/* Summary text */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
        <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Overview</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{summary.summary}</p>
      </div>

      {/* Key Skills */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
        <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">Key Skills</h3>
        <div className="flex flex-wrap gap-1.5">
          {summary.keySkills.slice(0, 12).map((skill) => (
            <span
              key={skill}
              className="bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 text-xs px-2.5 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
          {summary.keySkills.length > 12 && (
            <span className="text-slate-500 text-xs px-2 py-1">
              +{summary.keySkills.length - 12} more
            </span>
          )}
        </div>
      </div>

      {/* Previous Companies */}
      {summary.previousCompanies.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">Experience</h3>
          <div className="space-y-2">
            {summary.previousCompanies.slice(0, 4).map((company) => (
              <div key={company} className="flex items-center gap-2">
                <div className="w-6 h-6 bg-slate-700 rounded-md flex items-center justify-center flex-shrink-0">
                  <span className="text-slate-300 text-xs font-bold">
                    {company.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-slate-300 text-sm">{company}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {summary.education.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">Education</h3>
          <div className="space-y-2.5">
            {summary.education.slice(0, 3).map((edu, i) => (
              <div key={i} className="border-l-2 border-indigo-500/40 pl-3">
                <p className="text-slate-200 text-sm font-medium">{edu.degree}</p>
                <p className="text-slate-400 text-xs">{edu.institution}</p>
                {edu.year && <p className="text-slate-500 text-xs">{edu.year}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      {summary.strengths.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">Strengths</h3>
          <div className="space-y-1.5">
            {summary.strengths.slice(0, 4).map((strength) => (
              <div key={strength} className="flex items-start gap-2">
                <svg className="w-3.5 h-3.5 text-green-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-300 text-sm">{strength}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* File info */}
      <div className="mt-auto pt-2 flex items-center gap-2 text-slate-600 text-xs">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        {fileName}
      </div>
    </div>
  );
}
