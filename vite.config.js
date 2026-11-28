import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Dev-only endpoint for the box editor (open the app with ?edit): POST /__scene/<name> overwrites
 * images/<name>.json. Only existing scene files can be written. Not part of the production build.
 */
function sceneEditor() {
  return {
    name: "scene-editor",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__scene", (req, res) => {
        const fail = (code, msg) => { res.statusCode = code; res.end(msg); };
        if (req.method !== "POST") return fail(405, "POST only");
        const name = decodeURIComponent((req.url || "").replace(/^\/+/, "").split("?")[0]);
        const file = path.resolve(server.config.root, "images", `${name}.json`);
        if (!/^[\w.-]+$/.test(name) || !fs.existsSync(file)) return fail(400, "unknown scene");
        let body = "";
        req.on("data", (c) => { body += c; });
        req.on("end", () => {
          try {
            const j = JSON.parse(body);
            if (!Array.isArray(j.objects)) throw new Error("objects must be an array");
            fs.writeFileSync(file, `${JSON.stringify(j, null, 2)}\n`);
            res.end("saved");
          } catch (e) {
            fail(400, e.message);
          }
        });
      });
    },
  };
}

// Box editor (disabled): add sceneEditor() back to plugins to re-enable its save endpoint.
// export default defineConfig({ plugins: [react(), sceneEditor()] });
export default defineConfig({ plugins: [react()] });
