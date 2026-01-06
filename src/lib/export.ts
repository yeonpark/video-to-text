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
