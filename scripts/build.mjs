#!/usr/bin/env node
// Builds the Chrome Web Store upload: dist/localwallet-<version>.zip
//
//   node scripts/build.mjs                         # uses oauth2.client_id from manifest.json
//   CLIENT_ID=123-abc.apps.googleusercontent.com node scripts/build.mjs
//
// The store package differs from the dev folder in two ways:
//   - the "key" field is removed (the Web Store assigns and signs the ID itself);
//   - oauth2.client_id can be overridden, since the store ID needs its own OAuth client.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FILES = ["app.html", "app.css", "app.js", "background.js", "icons/icon16.png",
  "icons/icon32.png", "icons/icon48.png", "icons/icon128.png"];

const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
delete manifest.key;
if (process.env.CLIENT_ID) manifest.oauth2.client_id = process.env.CLIENT_ID;

const clientId = manifest.oauth2?.client_id || "";
if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(clientId) || clientId.startsWith("REPLACE_")) {
  console.error(`oauth2.client_id is not set (got "${clientId}").\n` +
    "Pass CLIENT_ID=<id>.apps.googleusercontent.com or put it in manifest.json.");
  process.exit(1);
}

const stage = join(root, "dist", "package");
const zip = join(root, "dist", `localwallet-${manifest.version}.zip`);
rmSync(stage, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(join(stage, "icons"), { recursive: true });
for (const f of FILES) cpSync(join(root, f), join(stage, f));
writeFileSync(join(stage, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

execFileSync("zip", ["-qrX", zip, "."], { cwd: stage, stdio: "inherit" });
console.log(`Built ${zip.replace(root + "/", "")} (version ${manifest.version}, client ${clientId})`);
