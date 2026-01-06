import { NextRequest, NextResponse } from "next/server";
import { extractKeywords } from "@/lib/keywords";

const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1/speech-to-text";

const SUPPORTED_FORMATS = [
  "video/mp4",
  "video/quicktime",
  "video/x-msvideo",
  "video/x-matroska",
  "video/webm",
  "video/x-m4v",
  "video/x-flv",
  "video/x-ms-wmv",
  "audio/mpeg",
  "audio/wav",
  "audio/mp4",
  "audio/webm",
];

const MAX_FILE_SIZE = 3 * 1024 * 1024 * 1024; // 3GB

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "ELEVENLABS_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size exceeds 3GB limit" },
        { status: 400 }
      );
    }

    const isSupported =
      SUPPORTED_FORMATS.includes(file.type) ||
      file.name.match(/\.(mp4|mov|avi|mkv|webm|m4v|flv|wmv|mp3|wav|m4a)$/i);

    if (!isSupported) {
      return NextResponse.json(
        { error: `Unsupported file format: ${file.type}` },
        { status: 400 }
      );
    }

    const elevenLabsFormData = new FormData();
    elevenLabsFormData.append("file", file);
    elevenLabsFormData.append("model_id", "scribe_v1");
    elevenLabsFormData.append("timestamps_granularity", "word");

    const response = await fetch(ELEVENLABS_API_URL, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
      },
      body: elevenLabsFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs API error:", errorText);
      return NextResponse.json(
        { error: `Transcription failed: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const keywords = extractKeywords(data.text);

    return NextResponse.json({
      text: data.text,
      words: data.words || [],
      language: data.language_code || "unknown",
      keywords,
    });
  } catch (error) {
    console.error("Transcription error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
