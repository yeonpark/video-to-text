"use client";

import { useCallback, useRef } from "react";
import { UploadItem, UploadStatus } from "@/types";

interface VideoUploaderProps {
  onFilesSelected: (files: File[]) => void;
  uploadItems: UploadItem[];
  onRemoveFile: (id: string) => void;
  onStartUpload: () => void;
  onClearCompleted: () => void;
  hasActiveUploads: boolean;
}

const ACCEPTED_FORMATS =
  ".mp4,.mov,.avi,.mkv,.webm,.m4v,.flv,.wmv,.mp3,.wav,.m4a";

// Status icon component
function StatusIcon({ status }: { status: UploadStatus }) {
  switch (status) {
    case "pending":
      return (
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24">
          <path
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case "uploading":
      return (
        <svg
          className="animate-spin w-5 h-5 text-blue-600"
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
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      );
    case "completed":
      return (
        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24">
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      );
    case "error":
      return (
        <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24">
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      );
  }
}

export default function VideoUploader({
  onFilesSelected,
  uploadItems,
  onRemoveFile,
  onStartUpload,
  onClearCompleted,
  hasActiveUploads,
}: VideoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        onFilesSelected(files);
      }
    },
    [onFilesSelected]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      if (files.length > 0) {
        onFilesSelected(files);
      }
      // Reset input to allow re-selecting same files
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [onFilesSelected]
  );

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    if (bytes < 1024 * 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  const pendingCount = uploadItems.filter((i) => i.status === "pending").length;
  const uploadingCount = uploadItems.filter(
    (i) => i.status === "uploading"
  ).length;
  const completedCount = uploadItems.filter(
    (i) => i.status === "completed"
  ).length;
  const errorCount = uploadItems.filter((i) => i.status === "error").length;

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-colors duration-200
          border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500
          ${hasActiveUploads ? "pointer-events-none opacity-50" : ""}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_FORMATS}
          onChange={handleFileSelect}
          className="hidden"
          disabled={hasActiveUploads}
          multiple
        />

        <div className="flex flex-col items-center gap-3">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>

          <div>
            <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
              Drag & drop video files
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              or click to browse (multiple files supported)
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Supports MP4, MOV, AVI, MKV, WebM, and more (max 3GB each)
          </p>
        </div>
      </div>

      {/* Upload Queue */}
      {uploadItems.length > 0 && (
        <div className="mt-4 space-y-3">
          {/* Summary Bar */}
          <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-between">
            <div className="flex gap-4 text-sm">
              {pendingCount > 0 && (
                <span className="text-gray-600 dark:text-gray-300">
                  {pendingCount} pending
                </span>
              )}
              {uploadingCount > 0 && (
                <span className="text-blue-600 dark:text-blue-400">
                  {uploadingCount} processing
                </span>
              )}
              {completedCount > 0 && (
                <span className="text-green-600 dark:text-green-400">
                  {completedCount} completed
                </span>
              )}
              {errorCount > 0 && (
                <span className="text-red-600 dark:text-red-400">
                  {errorCount} failed
                </span>
              )}
            </div>
            {(completedCount > 0 || errorCount > 0) && (
              <button
                onClick={onClearCompleted}
                className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                Clear completed
              </button>
            )}
          </div>

          {/* File List */}
          <div className="space-y-2">
            {uploadItems.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      <StatusIcon status={item.status} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-800 dark:text-gray-200 truncate">
                        {item.file.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(item.file.size)}
                        {item.status === "error" && item.error && (
                          <span className="text-red-500 ml-2">
                            - {item.error}
                          </span>
                        )}
                        {item.status === "uploading" && (
                          <span className="text-blue-500 ml-2">
                            Transcribing...
                          </span>
                        )}
                        {item.status === "completed" && (
                          <span className="text-green-500 ml-2">Done</span>
                        )}
                      </p>
                    </div>
                  </div>
                  {item.status === "pending" && (
                    <button
                      onClick={() => onRemoveFile(item.id)}
                      className="px-2 py-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Start Upload Button */}
          {pendingCount > 0 && (
            <button
              onClick={onStartUpload}
              disabled={hasActiveUploads}
              className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {hasActiveUploads
                ? `Transcribing ${uploadingCount} file(s)...`
                : `Transcribe ${pendingCount} file(s)`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
