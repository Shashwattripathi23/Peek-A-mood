// Loads every painting and its JSON from /images at build time.
// Each scene is a pair of files with the same name, e.g. images/demo-joy.png + images/demo-joy.json.
import { canonicalFeeling } from "./game.js";

const RAW = import.meta.glob("/images/*.json", { eager: true, query: "?raw", import: "default" });
const IMG = import.meta.glob("/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", { eager: true, import: "default" });

const base = (p) => p.split("/").pop().replace(/\.[^.]+$/, "");
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

// Hidden objects are tiny, so the clickable area is padded to at least this size (percent of the image).
const MIN_W = 3;
const MIN_H = 5;

// Vision models sometimes wrap JSON in a markdown fence; strip it.
const clean = (s) => s.replace(/^﻿/, "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");

/** box_2d is [ymin, xmin, ymax, xmax] on a 0-1000 scale. Returns percent boxes. */
function toBoxes(b) {
  if (!Array.isArray(b) || b.length !== 4) return null;
  const [y0, x0, y1, x1] = b.map((n) => Number(n) / 10);
  if (![y0, x0, y1, x1].every(Number.isFinite) || y1 <= y0 || x1 <= x0) return null;
  const box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  const w = Math.max(box.w, MIN_W), h = Math.max(box.h, MIN_H);
  const cx = x0 + box.w / 2, cy = y0 + box.h / 2;
  const hit = { x: clamp(cx - w / 2, 0, 100 - w), y: clamp(cy - h / 2, 0, 100 - h), w, h };
  return { box, hit };
}

export const SCENES = {};
export const PROBLEMS = [];
/** Every readable JSON that has an image, even ones the game skipped. Used by the dev-only box editor. */
export const EDITABLE = {};

const images = Object.fromEntries(Object.entries(IMG).map(([p, url]) => [base(p), url]));
const jsonIds = new Set();

// Scenes are keyed by file name, which is always unique. The JSON's sceneId only decides whether
// the scene is a demo ("demo-...") or a blind level.
for (const [path, raw] of Object.entries(RAW)) {
  const id = base(path);
  jsonIds.add(id);
  try {
    const j = JSON.parse(clean(raw));
    if (!images[id]) throw new Error(`no image file named ${id}.png/.jpg/.webp`);
    EDITABLE[id] = { src: images[id], json: j };
    const intendedFeeling = canonicalFeeling(j.intendedFeeling);
    if (!intendedFeeling) throw new Error("intendedFeeling is missing");
    const objects = [];
    for (const o of j.objects || []) {
      if (!o || o.found === false) continue;
      const boxes = toBoxes(o.box_2d);
      if (!boxes) continue;
      const tag = o.feeling == null ? null : String(o.feeling);
      objects.push({
        id: String(o.id),
        label: o.label || String(o.id),
        feeling: canonicalFeeling(tag), // e.g. "calm"
        tag: canonicalFeeling(tag) ? tag.toLowerCase() : null, // the word as written, e.g. "contentment"
        meaning: typeof o.meaning === "string" ? o.meaning : "", // how the object shows its feeling
        ...boxes,
      });
    }
    if (!objects.some((o) => o.id === j.intendedObjectId)) {
      throw new Error(`intended object "${j.intendedObjectId}" is missing, not found, or has no box`);
    }
    const demo = [j.sceneId, id].some((s) => typeof s === "string" && s.startsWith("demo-"));
    // Optional summary text: the painting's overall mood ("tone") and a sentence describing it ("scene").
    const tone = typeof j.tone === "string" ? j.tone.toLowerCase() : "";
    const description = typeof j.scene === "string" ? j.scene : "";
    SCENES[id] = { id, src: images[id], demo, intendedFeeling, intendedObjectId: String(j.intendedObjectId), objects, tone, description };
  } catch (e) {
    PROBLEMS.push(`${id}.json: ${e.message}`);
  }
}
// images/hero.* is the landing-page painting: it has no JSON and is never played.
export const HERO_SRC = images.hero || null;
for (const id of Object.keys(images)) if (id !== "hero" && !jsonIds.has(id)) PROBLEMS.push(`${id}: image has no matching JSON file`);

const demos = Object.values(SCENES).filter((s) => s.demo);
for (const f of new Set(demos.map((s) => s.intendedFeeling))) {
  const same = demos.filter((s) => s.intendedFeeling === f).map((s) => s.id);
  if (same.length > 1) PROBLEMS.push(`${same.join(", ")}: several demos for ${f}; using ${same.sort()[0]}`);
}

/** The demo painting for a feeling, if there is one. */
export const demoScene = (feelingId) =>
  demos.filter((s) => s.intendedFeeling === feelingId).sort((a, b) => a.id.localeCompare(b.id))[0];
export const DEMO_FEELINGS = [...new Set(demos.map((s) => s.intendedFeeling))];
// Every scene that isn't a demo is a blind level.
export const LEVEL_SCENES = Object.keys(SCENES).filter((id) => !SCENES[id].demo).sort();

export const intendedObject = (scene) => scene.objects.find((o) => o.id === scene.intendedObjectId);
export const objectById = (scene, id) => scene.objects.find((o) => o.id === id) || null;
/** Every object in the scene that carries the scene's intended feeling. Any of them is a right answer. */
export const answerObjects = (scene) => scene.objects.filter((o) => o.feeling === scene.intendedFeeling);
export const isAnswer = (scene, o) => Boolean(o) && o.feeling === scene.intendedFeeling;

/** The tagged object under a click (percent coordinates), preferring the smallest box when they overlap. */
export function hitTest(scene, x, y) {
  let best = null;
  for (const o of scene.objects) {
    const b = o.hit;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && (!best || b.w * b.h < best.hit.w * best.hit.h)) best = o;
  }
  return best;
}

export const boxStyle = (b, pad = 0) => ({
  left: `${Math.max(0, b.x - pad)}%`,
  top: `${Math.max(0, b.y - pad * 1.6)}%`,
  width: `${b.w + pad * 2}%`,
  height: `${b.h + pad * 3.2}%`,
});
