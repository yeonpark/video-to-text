"use client";

import { Transcript } from "@/types";
import ExportButtons from "./ExportButtons";

interface TranscriptViewerProps {
  transcript: Transcript;
}

export default function TranscriptViewer({ transcript }: TranscriptViewerProps) {
  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              {transcript.filename}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Language: {transcript.language.toUpperCase()} • {transcript.createdAt}
            </p>
          </div>
          <ExportButtons transcript={transcript} />
        </div>
      </div>

      <div className="p-4">
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Keywords
          </h4>
          <div className="flex flex-wrap gap-2">
            {transcript.keywords.slice(0, 15).map((keyword) => (
              <span
                key={keyword.word}
                className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
              >
                {keyword.word} ({keyword.count})
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Transcript
          </h4>
          <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg max-h-96 overflow-y-auto">
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
              {transcript.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
