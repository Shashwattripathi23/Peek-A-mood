import { FEELINGS } from "./game.js";

const KEY = import.meta.env.VITE_GEMINI_API_KEY;
const IMAGE_MODEL = "gemini-2.5-flash-image";
const TEXT_MODEL =  "gemini-3.5-flash-lite";
const base = (m) => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`;

export const hasKey = Boolean(KEY);

async function call(model, body) {
  if (!KEY) throw new Error("Missing VITE_GEMINI_API_KEY");
  const r = await fetch(base(model), {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 160)}`);
  const j = await r.json();
  return j.candidates?.[0]?.content?.parts ?? [];
}

/** Generate a painting from the prompt. Returns { dataUrl, base64, mime }. */
export async function generateImage(prompt) {
  const parts = await call(IMAGE_MODEL, {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio: "16:9" } },
  });
  const p = parts.find((x) => (x.inlineData || x.inline_data)?.data);
  if (!p) throw new Error("Gemini returned no image");
  const d = p.inlineData || p.inline_data;
  const mime = d.mimeType || d.mime_type || "image/png";
  return { base64: d.data, mime, dataUrl: `data:${mime};base64,${d.data}` };
}

/**
 * Ask Gemini (vision) where each hidden object ended up.
 * Returns { [feelingId]: {x,y,w,h} } in percent of the image.
 */
export async function locateObjects(img) {
  const list = FEELINGS.map((f) => `"${f.id}": ${f.object}`).join("\n");
  const parts = await call(TEXT_MODEL, {
    contents: [
      {
        parts: [
          { inlineData: { mimeType: img.mime, data: img.base64 } },
          {
            text: `This painting hides seven small objects. Find each one and return tight bounding boxes.
${list}
Reply JSON only: {"items":[{"id": string, "found": boolean, "box_2d": [ymin, xmin, ymax, xmax]}]} with coordinates normalised 0-1000.`,
          },
        ],
      },
    ],
    generationConfig: { responseMimeType: "application/json", temperature: 0 },
  });
  const text = parts.map((x) => x.text || "").join("");
  const items = JSON.parse(text).items || [];
  const out = {};
  for (const it of items) {
    if (!it.found || !Array.isArray(it.box_2d) || it.box_2d.length !== 4) continue;
    const [y0, x0, y1, x1] = it.box_2d.map((n) => Number(n) / 10);
    if (![y0, x0, y1, x1].every(Number.isFinite) || y1 <= y0 || x1 <= x0) continue;
    // Pad small boxes so they are comfortable to click.
    const w = Math.max(x1 - x0, 5), h = Math.max(y1 - y0, 6);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    out[it.id] = {
      x: Math.min(Math.max(0, cx - w / 2), 100 - w),
      y: Math.min(Math.max(0, cy - h / 2), 100 - h),
      w, h,
    };
  }
  return out;
}
