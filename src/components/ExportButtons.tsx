"use client";

import { Transcript } from "@/types";
import { exportToCSV, exportToMarkdown, downloadFile } from "@/lib/export";

interface ExportButtonsProps {
  transcript: Transcript;
}

export default function ExportButtons({ transcript }: ExportButtonsProps) {
  const handleExportCSV = () => {
    const csv = exportToCSV(transcript);
    const filename = transcript.filename.replace(/\.[^/.]+$/, "") + "_transcript.csv";
    downloadFile(csv, filename, "text/csv");
  };

  const handleExportMarkdown = () => {
    const md = exportToMarkdown(transcript);
    const filename = transcript.filename.replace(/\.[^/.]+$/, "") + "_transcript.md";
    downloadFile(md, filename, "text/markdown");
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleExportCSV}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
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
        onClick={handleExportMarkdown}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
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
