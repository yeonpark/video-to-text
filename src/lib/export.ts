import { Transcript } from "@/types";

export function exportToCSV(transcript: Transcript): string {
  const keywords = transcript.keywords.map((k) => k.word).join("; ");
  const escapedText = transcript.text.replace(/"/g, '""');

  const headers = "filename,language,keywords,created_at,transcript";
  const row = `"${transcript.filename}","${transcript.language}","${keywords}","${transcript.createdAt}","${escapedText}"`;

  return `${headers}\n${row}`;
}

export function exportToMarkdown(transcript: Transcript): string {
  const metadata = {
    filename: transcript.filename,
    language: transcript.language,
    keywords: transcript.keywords.map((k) => k.word),
    createdAt: transcript.createdAt,
  };

  return `# Transcript: ${transcript.filename}

## Metadata

\`\`\`json
${JSON.stringify(metadata, null, 2)}
\`\`\`

## Keywords

${transcript.keywords.map((k) => `- **${k.word}** (${k.count})`).join("\n")}

## Transcript

${transcript.text}
`;
}

export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Bulk export functions for multiple transcripts
export function exportAllToCSV(transcripts: Transcript[]): string {
  if (transcripts.length === 0) return "";

  const headers = "filename,language,keywords,created_at,transcript";
  const rows = transcripts.map((transcript) => {
    const keywords = transcript.keywords.map((k) => k.word).join("; ");
    const escapedText = transcript.text.replace(/"/g, '""');
    return `"${transcript.filename}","${transcript.language}","${keywords}","${transcript.createdAt}","${escapedText}"`;
  });

  return `${headers}\n${rows.join("\n")}`;
}

export function exportAllToMarkdown(transcripts: Transcript[]): string {
  if (transcripts.length === 0) return "";

  const header = `# Video Transcripts Bundle

Exported: ${new Date().toLocaleString()}
Total Files: ${transcripts.length}

---

`;

  const sections = transcripts.map((transcript, index) => {
    const metadata = {
      filename: transcript.filename,
      language: transcript.language,
      keywords: transcript.keywords.map((k) => k.word),
      createdAt: transcript.createdAt,
    };

    return `## ${index + 1}. ${transcript.filename}

### Metadata

\`\`\`json
${JSON.stringify(metadata, null, 2)}
\`\`\`

### Keywords

${transcript.keywords.map((k) => `- **${k.word}** (${k.count})`).join("\n")}

### Transcript

${transcript.text}

---
`;
  });

  return header + sections.join("\n");
}
