"use client";

import { useState, useCallback } from "react";
import VideoUploader from "@/components/VideoUploader";
import TranscriptViewer from "@/components/TranscriptViewer";
import ExportAllButtons from "@/components/ExportAllButtons";
import { Transcript, UploadItem, UploadStatus } from "@/types";

const MAX_CONCURRENT_UPLOADS = 10;

export default function Home() {
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  const [uploadQueue, setUploadQueue] = useState<UploadItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Derived state
  const hasActiveUploads = uploadQueue.some((item) => item.status === "uploading");

  // Add files to the queue
  const handleFilesSelected = useCallback((files: File[]) => {
    const newItems: UploadItem[] = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      status: "pending" as UploadStatus,
    }));
    setUploadQueue((prev) => [...prev, ...newItems]);
    setError(null);
  }, []);

  // Remove a file from queue (before upload starts)
  const handleRemoveFile = useCallback((id: string) => {
    setUploadQueue((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Update a specific upload item's status
  const updateUploadItem = useCallback((id: string, updates: Partial<UploadItem>) => {
    setUploadQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  // Transcribe a single file (returns promise)
  const transcribeFile = async (uploadItem: UploadItem): Promise<void> => {
    updateUploadItem(uploadItem.id, { status: "uploading" });

    const formData = new FormData();
    formData.append("file", uploadItem.file);

    try {
      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        updateUploadItem(uploadItem.id, {
          status: "error",
          error: data.error || "Transcription failed",
        });
        return;
      }

      const newTranscript: Transcript = {
        id: uploadItem.id,
        filename: uploadItem.file.name,
        text: data.text,
        words: data.words,
        language: data.language,
        keywords: data.keywords,
        createdAt: new Date().toLocaleString(),
      };

      updateUploadItem(uploadItem.id, {
        status: "completed",
        transcript: newTranscript,
      });
      setTranscripts((prev) => [newTranscript, ...prev]);
    } catch {
      updateUploadItem(uploadItem.id, {
        status: "error",
        error: "Failed to connect to server",
      });
    }
  };

  // Start all pending uploads in parallel (with concurrency limit)
  const handleStartUpload = useCallback(async () => {
    const pendingItems = uploadQueue.filter((item) => item.status === "pending");

    if (pendingItems.length === 0) return;

    // Process in batches for concurrency control
    for (let i = 0; i < pendingItems.length; i += MAX_CONCURRENT_UPLOADS) {
      const batch = pendingItems.slice(i, i + MAX_CONCURRENT_UPLOADS);
      await Promise.allSettled(batch.map((item) => transcribeFile(item)));
    }
  }, [uploadQueue]);

  // Clear completed/error items from queue
  const handleClearCompleted = useCallback(() => {
    setUploadQueue((prev) =>
      prev.filter((item) => item.status === "pending" || item.status === "uploading")
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Video to Text
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Upload video files to transcribe them using AI
          </p>
        </header>

        <div className="mb-8">
          <VideoUploader
            onFilesSelected={handleFilesSelected}
            uploadItems={uploadQueue}
            onRemoveFile={handleRemoveFile}
            onStartUpload={handleStartUpload}
            onClearCompleted={handleClearCompleted}
            hasActiveUploads={hasActiveUploads}
          />

          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}
        </div>

        {transcripts.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Transcripts ({transcripts.length})
              </h2>
              <ExportAllButtons transcripts={transcripts} />
            </div>
            {transcripts.map((transcript) => (
              <TranscriptViewer key={transcript.id} transcript={transcript} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
