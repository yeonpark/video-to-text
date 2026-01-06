import { WordTimestamp } from "@/types";

const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1/speech-to-text";

interface ElevenLabsWord {
  text: string;
  start: number;
  end: number;
}

interface ElevenLabsResponse {
  text: string;
  words: ElevenLabsWord[];
  language_code: string;
  language_probability: number;
}

export async function transcribeVideo(
  file: File
): Promise<{ text: string; words: WordTimestamp[]; language: string }> {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY is not configured");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("model_id", "scribe_v1");
  formData.append("timestamps_granularity", "word");

  const response = await fetch(ELEVENLABS_API_URL, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API error: ${response.status} - ${errorText}`);
  }

  const data: ElevenLabsResponse = await response.json();

  return {
    text: data.text,
    words: data.words.map((w) => ({
      text: w.text,
      start: w.start,
      end: w.end,
    })),
    language: data.language_code,
  };
}
