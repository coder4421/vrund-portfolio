import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";

const assets = new Set(["aurora.webp", "aurora-day.webp", "favicon.svg", "portfolio-social.png", "ml-vs-dl-infographic.png", "ml-vs-dl-infographic.webp"]);
const routes = new Set(["artifact", "data-challenge-scenarios", "experiments", "healthcare-ai-ethics", "_not-found"]);
const rootFiles = new Set(["404.html", "404/index.html", "robots.txt", "sitemap.xml", "artifact.html", "data-challenge-scenarios.html"]);

export function verifyFiles(directory) {
  for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    const path = entry.parentPath.slice(directory.length).replace(/^\//, "");
    const file = path ? path + "/" + entry.name : entry.name;
    assert.ok(!entry.isSymbolicLink(), "Unexpected symlink: " + file);
    if (entry.isDirectory()) continue;
    assert.doesNotMatch(file, /(?:^|\/)(?:v2|review|qa|reports?|screenshots?|tests?)(?:\/|\.|$)|playwright|lighthouse|screenshot|\.trace|\.har|\.zip|\.pdf/i);
    if (assets.has(file) || rootFiles.has(file)) continue;
    if (file.startsWith("_next/static/")) {
      assert.ok(existsSync(".next/" + file.slice(6)), "Unrecognized Next asset: " + file);
      assert.match(file, /^_next\/static\/(?:chunks\/.+\.js|css\/[a-f0-9]+\.css|media\/(?:activations|ann|audience|cnn|ethics|fit_danger|gan|overlap|rnn)\.[a-f0-9]+\.png|media\/(?:inter|geist-mono)\.[a-f0-9]+\.woff2|[\w-]+\/_(?:ssg|build)Manifest\.js)$/);
      continue;
    }
    assert.ok((!path || routes.has(path)) && ["index.html", "index.txt", "__next._full.txt", "__next._tree.txt",
      "__next." + (path ? path + "." : "") + "__PAGE__.txt"].includes(entry.name), "Unexpected export: " + file);
  }
}
