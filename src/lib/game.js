// Game content: the 7 feelings and how typed answers are matched to them.

export const FEELINGS = [
  { id: "joy", name: "Joy", glyph: "☀️", color: "#C9A227", line: "Joy is bright and light, and it floats." },
  { id: "sadness", name: "Sadness", glyph: "🌧️", color: "#5E7F9A", line: "Sadness is quiet, and it bends." },
  { id: "anger", name: "Anger", glyph: "🔥", color: "#8E3B28", line: "Anger breaks things, then goes silent." },
  { id: "fear", name: "Fear", glyph: "🕯️", color: "#6B5B7B", line: "Fear keeps its light small and close." },
  { id: "love", name: "Love", glyph: "🌾", color: "#B5527A", line: "Love is ordinary and warm." },
  { id: "hope", name: "Hope", glyph: "🌱", color: "#5F8A4B", line: "Hope is small, and it keeps growing." },
  { id: "friendship", name: "Friendship", glyph: "☕", color: "#A0723A", line: "Friendship sits next to you without a word." },
];

export const feelingById = Object.fromEntries(FEELINGS.map((f) => [f.id, f]));

// Words a player might type for each feeling. Matching is whole-word and case-insensitive.
const SYNONYMS = {
  joy: ["joy", "joyful", "joyous", "happy", "happiness", "glad", "delight", "delighted", "cheer", "cheerful", "merry", "fun", "playful", "excited", "excitement", "elated", "bliss"],
  sadness: ["sad", "sadness", "sorrow", "sorrowful", "grief", "grieving", "unhappy", "unhappiness", "melancholy", "depressed", "depression", "mourning", "gloomy", "gloom", "heartbreak", "heartbroken", "loss"],
  anger: ["anger", "angry", "rage", "mad", "fury", "furious", "frustration", "frustrated", "annoyed", "annoyance", "irritation", "irritated", "hate", "hatred", "resentment"],
  fear: ["fear", "afraid", "scared", "scary", "fright", "frightened", "terror", "terrified", "anxiety", "anxious", "worry", "worried", "dread", "nervous", "panic"],
  love: ["love", "loving", "loved", "affection", "romance", "romantic", "care", "caring", "tenderness", "tender", "adoration", "devotion"],
  hope: ["hope", "hopeful", "hopefulness", "optimism", "optimistic", "renewal", "growth", "faith", "resilience", "rebirth", "new beginning", "new life"],
  friendship: ["friendship", "friend", "friends", "friendly", "companionship", "companion", "companions", "togetherness", "together", "bond", "camaraderie", "fellowship", "sharing", "company"],
};

/** Map free text to a feeling id, or null if no known word appears. The earliest match wins. */
export function matchFeeling(text) {
  const t = ` ${String(text).toLowerCase().replace(/[^a-z]+/g, " ").trim()} `;
  let best = null;
  for (const [id, words] of Object.entries(SYNONYMS)) {
    for (const w of words) {
      const i = t.indexOf(` ${w} `);
      if (i >= 0 && (!best || i < best.i)) best = { id, i };
    }
  }
  return best ? best.id : null;
}
