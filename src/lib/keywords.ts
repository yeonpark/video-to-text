import { Keyword } from "@/types";

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
  "of", "with", "by", "from", "as", "is", "was", "are", "were", "been",
  "be", "have", "has", "had", "do", "does", "did", "will", "would", "could",
  "should", "may", "might", "must", "shall", "can", "need", "dare", "ought",
  "used", "it", "its", "this", "that", "these", "those", "i", "you", "he",
  "she", "we", "they", "what", "which", "who", "whom", "whose", "where",
  "when", "why", "how", "all", "each", "every", "both", "few", "more",
  "most", "other", "some", "such", "no", "nor", "not", "only", "own",
  "same", "so", "than", "too", "very", "just", "also", "now", "here",
  "there", "then", "once", "if", "because", "although", "while", "until",
  "before", "after", "above", "below", "between", "into", "through",
  "during", "under", "again", "further", "about", "out", "up", "down",
  "off", "over", "any", "him", "her", "them", "my", "your", "our", "their",
  "me", "us", "myself", "yourself", "himself", "herself", "itself",
  "ourselves", "themselves", "am", "being", "get", "got", "going", "go",
  "went", "come", "came", "make", "made", "take", "took", "see", "saw",
  "know", "knew", "think", "thought", "say", "said", "like", "well",
  "back", "even", "still", "way", "want", "give", "first", "last", "long",
  "great", "little", "own", "put", "thing", "things", "man", "men",
  "woman", "women", "people", "time", "year", "years", "day", "days",
  "good", "new", "old", "right", "left", "look", "looks", "looking",
  "really", "actually", "basically", "kind", "sort", "lot", "much",
  "many", "something", "anything", "nothing", "everything", "someone",
  "anyone", "everyone", "one", "two", "three", "okay", "yeah", "yes",
  "uh", "um", "oh", "ah", "hmm", "gonna", "wanna", "gotta"
]);

export function extractKeywords(text: string, topN: number = 20): Keyword[] {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

  const frequency: Map<string, number> = new Map();

  for (const word of words) {
    frequency.set(word, (frequency.get(word) || 0) + 1);
  }

  const sorted = Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN);

  return sorted.map(([word, count]) => ({ word, count }));
}
