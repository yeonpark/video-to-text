# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Video-to-text transcription app using Next.js and ElevenLabs Speech-to-Text API. Supports video file uploads, keyword extraction, and export to CSV/MD formats.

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
│   ├── api/transcribe/route.ts   # ElevenLabs API integration
│   ├── page.tsx                  # Main page (client component)
│   └── layout.tsx                # Root layout
├── components/
│   ├── VideoUploader.tsx         # Drag-drop upload with progress
│   ├── TranscriptViewer.tsx      # Display transcript + keywords
│   └── ExportButtons.tsx         # CSV/MD export
├── lib/
│   ├── elevenlabs.ts             # ElevenLabs client (unused, logic in route)
│   ├── keywords.ts               # Frequency-based keyword extraction
│   └── export.ts                 # CSV/MD generation utilities
└── types/
    └── index.ts                  # TypeScript interfaces
```

## Key Patterns

- **API Route**: `/api/transcribe` handles file upload, calls ElevenLabs API, extracts keywords
- **Client-side state**: Transcripts stored in React state (no database)
- **Export**: Client-side file generation and download
- **Video formats**: mp4, mov, avi, mkv, webm, m4v, flv, wmv (max 3GB)

## Future Considerations

- Database integration (NoSQL) for transcript persistence
- The Transcript type in `src/types/index.ts` is designed to be database-ready
