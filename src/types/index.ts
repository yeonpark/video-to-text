export interface WordTimestamp {
  text: string;
  start: number;
  end: number;
}

export interface Keyword {
  word: string;
  count: number;
}

export interface Transcript {
  id: string;
  filename: string;
  text: string;
  words: WordTimestamp[];
  language: string;
  keywords: Keyword[];
  createdAt: string;
}

export interface TranscribeResponse {
  text: string;
  words: WordTimestamp[];
  language: string;
  keywords: Keyword[];
}

export interface ExportData {
  filename: string;
  text: string;
  keywords: string[];
  language: string;
  createdAt: string;
}

// Multi-upload types
export type UploadStatus = 'pending' | 'uploading' | 'completed' | 'error';

export interface UploadItem {
  id: string;
  file: File;
  status: UploadStatus;
  error?: string;
  transcript?: Transcript;
}
