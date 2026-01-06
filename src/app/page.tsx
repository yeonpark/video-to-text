"use client";

import { useState } from "react";
import VideoUploader from "@/components/VideoUploader";
import TranscriptViewer from "@/components/TranscriptViewer";
import { Transcript } from "@/types";

export default function Home() {
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUploadStart = () => {
    setIsLoading(true);
    setError(null);
  };

  const handleUploadComplete = (data: {
    text: string;
    words: { text: string; start: number; end: number }[];
    language: string;
    keywords: { word: string; count: number }[];
    filename: string;
  }) => {
    const newTranscript: Transcript = {
      id: crypto.randomUUID(),
      filename: data.filename,
      text: data.text,
      words: data.words,
      language: data.language,
      keywords: data.keywords,
      createdAt: new Date().toLocaleString(),
    };

    setTranscripts((prev) => [newTranscript, ...prev]);
    setIsLoading(false);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Video to Text
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Upload a video file to transcribe it using AI
          </p>
        </header>

        <div className="mb-8">
          <VideoUploader
            onUploadStart={handleUploadStart}
            onUploadComplete={handleUploadComplete}
            onError={handleError}
            isLoading={isLoading}
          />

          {isLoading && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <svg
                  className="animate-spin h-5 w-5 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="text-blue-700 dark:text-blue-300">
                  Transcribing video... This may take a few minutes for longer videos.
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}
        </div>

        {transcripts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              Transcripts ({transcripts.length})
            </h2>
            {transcripts.map((transcript) => (
              <TranscriptViewer key={transcript.id} transcript={transcript} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
