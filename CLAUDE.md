# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Video-to-text transcription app using Next.js and ElevenLabs Speech-to-Text API. Supports multiple video file uploads with parallel transcription, keyword extraction, and export to CSV/MD formats (single or bulk).

## Build & Run Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Production build
npm run lint         # Run ESLint
```

## Environment Setup

Copy `.env.example` to `.env.local` and add your ElevenLabs API key:
```
ELEVENLABS_API_KEY=your_api_key_here
```

## Architecture

```
src/
├── app/
│   ├── api/transcribe/route.ts   # ElevenLabs API integration (single file)
│   ├── page.tsx                  # Main page: upload queue state, parallel transcription
│   └── layout.tsx                # Root layout
├── components/
│   ├── VideoUploader.tsx         # Multi-file drag-drop, upload queue UI
│   ├── TranscriptViewer.tsx      # Display transcript + keywords
│   ├── ExportButtons.tsx         # Single transcript CSV/MD export
│   └── ExportAllButtons.tsx      # Bulk export all transcripts
├── lib/
│   ├── elevenlabs.ts             # ElevenLabs client (unused, logic in route)
│   ├── keywords.ts               # Frequency-based keyword extraction
│   └── export.ts                 # CSV/MD generation (single + bulk)
└── types/
    └── index.ts                  # TypeScript interfaces (Transcript, UploadItem, etc.)
```

## Key Patterns

- **Multi-file Upload**: VideoUploader accepts multiple files, displays queue with per-file status
- **Parallel Transcription**: page.tsx manages upload queue, fires API calls in parallel (max 3 concurrent)
- **Upload Queue State**: `UploadItem[]` with status: pending | uploading | completed | error
- **API Route**: `/api/transcribe` handles single file upload, calls ElevenLabs API, extracts keywords
- **Client-side state**: Transcripts stored in React state (no database)
- **Export**: Single transcript export + bulk "Export All" for multiple transcripts
- **Video formats**: mp4, mov, avi, mkv, webm, m4v, flv, wmv (max 3GB each)

## Types

```typescript
type UploadStatus = 'pending' | 'uploading' | 'completed' | 'error';

interface UploadItem {
  id: string;
  file: File;
  status: UploadStatus;
  error?: string;
  transcript?: Transcript;
}
```

## Future Considerations

- Database integration (NoSQL) for transcript persistence
- The Transcript type in `src/types/index.ts` is designed to be database-ready
