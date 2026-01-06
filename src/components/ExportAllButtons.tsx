"use client";

import { Transcript } from "@/types";
import { exportAllToCSV, exportAllToMarkdown, downloadFile } from "@/lib/export";

interface ExportAllButtonsProps {
  transcripts: Transcript[];
}

export default function ExportAllButtons({ transcripts }: ExportAllButtonsProps) {
  const handleExportAllCSV = () => {
    const csv = exportAllToCSV(transcripts);
    const filename = `transcripts_bundle_${Date.now()}.csv`;
    downloadFile(csv, filename, "text/csv");
  };

  const handleExportAllMarkdown = () => {
    const md = exportAllToMarkdown(transcripts);
    const filename = `transcripts_bundle_${Date.now()}.md`;
    downloadFile(md, filename, "text/markdown");
  };

  if (transcripts.length < 2) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500 dark:text-gray-400">Export all:</span>
      <button
        onClick={handleExportAllCSV}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white bg-green-600 hover:bg-green-700 rounded transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
          />
        </svg>
        CSV
      </button>
      <button
        onClick={handleExportAllMarkdown}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white bg-green-600 hover:bg-green-700 rounded transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        MD
      </button>
    </div>
  );
}
