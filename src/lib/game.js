// Game content: the feelings and how words (typed answers, object tags) are matched to them.

// `color` is each feeling's pigment, used for its name and the hover sweep on the start page.
export const FEELINGS = [
  { id: "joy", name: "Joy", color: "#E0A526", line: "Joy is bright and light, and it floats." },
  { id: "calm", name: "Calm", color: "#6FA3A8", line: "Calm curls up and stays still." },
  { id: "love", name: "Love", color: "#D9546F", line: "Love is ordinary and warm." },
  { id: "hope", name: "Hope", color: "#8DB255", line: "Hope is small, and it keeps growing." },
  { id: "friendship", name: "Friendship", color: "#D08A4A", line: "Friendship sits next to you without a word." },
  { id: "gratitude", name: "Gratitude", color: "#E07B3A", line: "Gratitude leaves something behind for someone." },
  { id: "kindness", name: "Kindness", color: "#C98B6B", line: "Kindness is a small thing, given quietly." },
  { id: "courage", name: "Courage", color: "#C9573A", line: "Courage stands its ground, even when small." },
  { id: "sadness", name: "Sadness", color: "#6F8FB0", line: "Sadness is quiet, and it bends." },
  { id: "anger", name: "Anger", color: "#D64A2E", line: "Anger breaks things, then goes silent." },
  { id: "fear", name: "Fear", color: "#9A84B8", line: "Fear keeps its light small and close." },
];

const KNOWN = Object.fromEntries(FEELINGS.map((f) => [f.id, f]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Metadata for a feeling id. Feelings not in the list above still work, with a plain look. */
export const feelingInfo = (id) =>
  KNOWN[id] || { id, name: cap(String(id)), color: "#B8AC98", line: "" };

// Words that count as each feeling, for typed answers and for object tags in the JSON.
// Matching is whole-word and case-insensitive.
const SYNONYMS = {
  joy: ["joy", "joyful", "joyous", "happy", "happiness", "glad", "delight", "delighted", "cheer", "cheerful", "merry", "fun", "playful", "playfulness", "excited", "excitement", "elated", "bliss"],
  calm: ["calm", "calmness", "peace", "peaceful", "contentment", "content", "serenity", "serene", "tranquil", "tranquility", "tranquillity", "relaxed", "relaxation", "rest", "restful", "stillness", "quiet"],
  love: ["love", "loving", "loved", "affection", "romance", "romantic", "tenderness", "tender", "adoration", "devotion"],
  hope: ["hope", "hopeful", "hopefulness", "optimism", "optimistic", "renewal", "growth", "faith", "resilience", "rebirth", "new beginning", "new life"],
  friendship: ["friendship", "friend", "friends", "friendly", "companionship", "companion", "companions", "togetherness", "together", "bond", "camaraderie", "fellowship", "sharing", "company"],
  gratitude: ["gratitude", "grateful", "thankful", "thankfulness", "thanks", "thanksgiving", "appreciation", "appreciative", "blessing", "blessed"],
  kindness: ["kindness", "kind", "compassion", "compassionate", "generosity", "generous", "charity", "charitable", "giving", "empathy", "sympathy", "care", "caring", "helpful", "goodwill"],
  courage: ["courage", "courageous", "brave", "bravery", "bold", "boldness", "valour", "valor", "heroism", "heroic", "hero", "fearless", "daring"],
  sadness: ["sad", "sadness", "sorrow", "sorrowful", "grief", "grieving", "unhappy", "unhappiness", "melancholy", "depressed", "depression", "mourning", "gloomy", "gloom", "heartbreak", "heartbroken", "loss"],
  anger: ["anger", "angry", "rage", "mad", "fury", "furious", "frustration", "frustrated", "annoyed", "annoyance", "irritation", "irritated", "hate", "hatred", "resentment"],
  fear: ["fear", "afraid", "scared", "scary", "fright", "frightened", "terror", "terrified", "anxiety", "anxious", "worry", "worried", "dread", "nervous", "panic"],
};

/** Map free text to a known feeling id, or null if no known word appears. The earliest match wins. */
export function matchFeeling(text) {
  const t = ` ${String(text).toLowerCase().replace(/[^a-z]+/g, " ").trim()} `.replace(/ kind of /g, " ");
  let best = null;
  for (const [id, words] of Object.entries(SYNONYMS)) {
    for (const w of words) {
      const i = t.indexOf(` ${w} `);
      if (i >= 0 && (!best || i < best.i)) best = { id, i };
    }
  }
  return best ? best.id : null;
}

/** Normalise a feeling tag from a JSON file: "contentment" -> "calm". Unknown words are kept as they are. */
export function canonicalFeeling(tag) {
  if (tag == null || String(tag).trim() === "" || String(tag).toLowerCase() === "null") return null;
  const raw = String(tag).trim().toLowerCase();
  return KNOWN[raw] ? raw : matchFeeling(raw) || raw;
}
