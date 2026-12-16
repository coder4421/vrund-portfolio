import assert from "node:assert/strict";
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync } from "node:fs";

import { verifyFiles } from "./release-files.mjs";

verifyFiles("out");
for (const route of ["artifact", "data-challenge-scenarios"]) {
  copyFileSync(`out/${route}/index.html`, `out/${route}.html`);
}
const home = readFileSync("out/index.html", "utf8");
assert.doesNotMatch(home, /__next_f|<script[^>]+src=/);
assert.match(home, /navigator\.clipboard/);
assert.deepEqual([...home.matchAll(/<script\b[^>]*>/g)].map(match => match[0]),
  ['<script id="portfolio-theme-script">', '<script id="copy-email-script">']);
assert.doesNotMatch(home, /\/vrund-portfolio\/v2\//);
const artifact = readFileSync("out/artifact/index.html", "utf8");
assert.equal(artifact, readFileSync("out/artifact.html", "utf8"));
const scenarios = readFileSync("out/data-challenge-scenarios/index.html", "utf8");
assert.equal(scenarios, readFileSync("out/data-challenge-scenarios.html", "utf8"));
const ethics = readFileSync("out/healthcare-ai-ethics/index.html", "utf8");
for (const page of [home, artifact, scenarios, ethics]) {
  assert.match(page, /class="site-header shell"/);
  if (page !== home) assert.match(page, /src="\/vrund-portfolio\/_next\/static\//);
}
assert.match(artifact, /src="\/vrund-portfolio\/ml-vs-dl-infographic\.png"/);
assert.match(artifact, /srcset="\/vrund-portfolio\/ml-vs-dl-infographic\.webp"/);
assert.ok(existsSync("out/ml-vs-dl-infographic.webp"), "Optimized infographic is missing from the export");
assert.ok(existsSync("out/ml-vs-dl-infographic.png"), "Original infographic download is missing from the export");
assert.match(artifact, /id="ai-notes"[^>]*>\s*<details[^>]*><summary>.+?<\/summary>.*?class="archive-content".*?<h2>/s);
assert.doesNotMatch(artifact, /ml-vs-dl-preview\.jpg/);
assert.match(artifact, /<h2 id="screenwise-title">[^<]+<\/h2>/);
const team = artifact.match(/class="team-strip glass"[^>]*>.*?<ul>(.*?)<\/ul>/s);
assert.deepEqual([...team[1].matchAll(/<\/span>([^<]+)<\/li>/g)].map(match => match[1]),
  ["Vrund", "Raghvendra", "Mitang", "Vincent"]);
const designNotes = artifact.match(/<h3>[^<]+<\/h3>\s*<details class="artifact-more"><summary>[^<]+<\/summary>(.*?)<\/details>/s);
assert.ok(designNotes, "ScreenWise design notes need a heading and disclosure");
assert.equal((designNotes[1].match(/<h4>[^<]+<\/h4>/g) ?? []).length, 5);
assert.match(home, /href="\/vrund-portfolio\/artifact\/"/);
assert.deepEqual([...home.matchAll(/href="\/vrund-portfolio\/artifact\/#(artifact-\d+)"/g)].map(match => match[1]), [
  "artifact-1", "artifact-2", "artifact-3", "artifact-4",
]);
const experiments = readFileSync("out/experiments/index.html", "utf8");
const homepage = home.replaceAll("<!-- -->", "");
assert.match(homepage, /<h1 id="home-title">[^<]+/);
for (const id of ["completed-artifacts", "expertise", "about", "target-audience", "audience", "contact"]) {
  assert.ok(homepage.includes(`id="${id}"`), `Missing homepage section ${id}`);
}
assert.doesNotMatch(home, /id="(?:architecture|playground-title)"/);
assert.match(experiments, /id="architecture"/);
assert.match(experiments, /id="playground-title"/);
const completed = homepage.match(/id="completed-artifacts"[^>]*>(.*?)<\/section>/s);
assert.ok(completed);
for (const page of [home, artifact, scenarios]) {
  assert.doesNotMatch(page, /Wallet preview|ENS preview|vrund\.eth/);
}
assert.match(experiments, /Wallet preview/);
assert.match(experiments, /vrund\.eth/);

const labels = ["Artifact Title", "Introduction", "Objective", "Description", "Process", "Tools and Technologies Used", "Value Proposition", "Unique Value", "Relevance", "Target Audience", "References (APA 7)"];
const fieldBlocks = html => [...html.matchAll(/<h3>Artifact information<\/h3>\s*<div class="artifact-spec">([\s\S]*?References \(APA 7\)<\/h4>[\s\S]*?<\/p>)/g)];
const collectionFields = fieldBlocks(artifact);
const standaloneFields = fieldBlocks(scenarios);
assert.equal(collectionFields.length, 5);
assert.deepEqual([...artifact.matchAll(/id="artifact-([1-5])"/g)].map(m => m[1]), ["1", "2", "3", "4", "5"]);
assert.deepEqual([...artifact.matchAll(/href="#(artifact-\d+)"[^>]*>/g)].slice(0, 5).map(match => match[1]), [
  "artifact-1", "artifact-2", "artifact-3", "artifact-4", "artifact-5",
]);
const ethicsFields = fieldBlocks(ethics);
assert.equal(ethicsFields.length, 1);
assert.match(ethicsFields[0][1], /Tools and Technologies Used.*?I used ChatGPT.*?interactive example and proposed architecture/s);
assert.doesNotMatch(ethics, /Critical reflection|#reflection/i);
assert.equal(ethicsFields[0][1], collectionFields[4][1]);
assert.equal(standaloneFields.length, 1);
for (const [, block] of [...collectionFields, ...standaloneFields]) {
  assert.deepEqual([...block.matchAll(/<h4>([^<]+)<\/h4>/g)].map(match => match[1]), labels);
}
assert.equal(standaloneFields[0][1].replace(/>\s+</g, "><"), collectionFields[3][1].replace(/>\s+</g, "><"));
for (const [page, count] of [[artifact, 4], [scenarios, 1]]) {
  const notes = [...page.matchAll(/<section class="card artifact-reading-notes">\s*<h([23])>[^<]+<\/h\1>\s*<(?:p|ul)>/g)];
  assert.equal(notes.length, count * 2);

}
assert.equal((artifact.match(/aria-label="Go to slide \d+"/g) ?? []).length, 11);
for (const page of [artifact, scenarios]) {
  assert.doesNotMatch(page, /Newsreader|IBM Plex Mono|Archivo,sans-serif/);
  assert.match(page, /role="status">[^<]+<\/p>/);
  assert.deepEqual([...page.matchAll(/<h2 id="scenario-([1-3])"/g)].map(match => match[1]), ["1", "2", "3"]);
  assert.deepEqual([...page.matchAll(/href="#scenario-ref-(\d+)"/g)].map(match => Number(match[1])).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (let citation = 1; citation <= 9; citation++) {
    assert.match(page, new RegExp(`id="scenario-ref-${citation}"`));
  }
}
assert.match(artifact, /data-target="artifact-4-information"/);
assert.match(scenarios, /data-target="artifact-info"/);
assert.equal((artifact.match(/class="[^"]*apa-references[^"]*"/g) ?? []).length, 4);

const pages = new Map([
  ["/vrund-portfolio/", home],
  ["/vrund-portfolio/artifact/", artifact],
  ["/vrund-portfolio/data-challenge-scenarios/", scenarios],
  ["/vrund-portfolio/experiments/", experiments],
  ["/vrund-portfolio/healthcare-ai-ethics/", ethics],
]);
const origin = "https://coder4421.github.io";
const base = "/vrund-portfolio";
for (const [route, html] of pages) {
  assert.doesNotMatch(html, /id="in-progress"|Other planned projects|Change Leadership Plan|Email Spam Classifier|Artifact 0?[6-9]\b/i, route);
  assert.equal((html.match(/<main id="main-content"/g) ?? []).length, 1, route);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, route);
  assert.match(html, /<select aria-label="Color theme"[^>]*>.*?value="system".*?value="light".*?value="dark"/s);
  assert.ok(html.includes(`rel="canonical" href="${origin}${route}"`), `Incorrect canonical URL on ${route}`);
  for (const property of ["title", "description", "type"]) {
    assert.ok(html.includes(`property="og:${property}"`), `Missing Open Graph ${property} on ${route}`);
  }
  assert.ok(html.includes(`property="og:url" content="${origin}${route}"`), `Incorrect Open Graph URL on ${route}`);
  for (const [link] of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g)) {
    const url = new URL(link.match(/href="([^"]+)"/)[1]);
    if (url.origin === origin) continue;
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  const ids = [...html.matchAll(/<[a-z][^>]*?\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${route}`);
  for (const [, href] of html.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href.replaceAll("&amp;", "&"), origin + route);
    if (target.origin !== origin) continue;
    assert.ok(target.pathname.startsWith("/vrund-portfolio/"), `Link leaves Pages base path: ${href}`);
    const path = `out${decodeURIComponent(target.pathname.slice("/vrund-portfolio".length))}`;
    assert.ok(existsSync(path), `Missing export: ${href} on ${route}`);
    const isDirectory = statSync(path).isDirectory();
    if (isDirectory) {
      assert.ok(target.pathname.endsWith("/"), `Missing trailing slash: ${href} on ${route}`);
      assert.ok(existsSync(path + "index.html"), `Missing directory index: ${href} on ${route}`);
    }
    if (!target.hash) continue;
    const destination = pages.get(target.pathname) ?? readFileSync(isDirectory ? path + "index.html" : path, "utf8");
    assert.ok(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `Missing anchor: ${href} on ${route}`);
  }
}
for (const file of readdirSync("out/_next/static", { recursive: true })) {
  if (!file.endsWith(".css")) continue;
  const css = readFileSync("out/_next/static/" + file, "utf8");
  assert.doesNotMatch(css, /@media[^{]*var\(|Newsreader/);
}
const sitemap = readFileSync("out/sitemap.xml", "utf8");
const robots = readFileSync("out/robots.txt", "utf8");
for (const route of pages.keys()) assert.ok(sitemap.includes(`${origin}${route}`), `Missing sitemap URL ${route}`);
assert.ok(robots.includes(`${base}/`), "Robots rules must allow the GitHub Pages base path");
assert.ok(robots.includes(`${origin}${base}/sitemap.xml`), "Robots file must reference the exported sitemap");
assert.match(homepage, /href="#completed-artifacts"/);
const menus = [...homepage.matchAll(/<nav aria-label="Main navigation">(.*?)<\/nav>/gs)];
assert.equal(menus.length, 2);
assert.equal(menus[0][1], menus[1][1]);
assert.match(menus[0][1], /href="\/vrund-portfolio\/#contact"/);
const destinations = [1, 2, 3, 4].map(n => `${base}/artifact/#artifact-${n}`).concat(`${base}/healthcare-ai-ethics/`);
assert.deepEqual([...completed[1].matchAll(/<h3 class="work-title"><a href="([^"]+)"/g)].map(m => m[1]), [destinations[4], ...destinations.slice(0, 4)]);
assert.deepEqual([...scenarios.matchAll(/class="ctx-card" href="([^"]+)"/g)].map(m => m[1]), destinations);
assert.deepEqual([...completed[1].matchAll(/class="work-meta"><b>(\d+)<\/b>/g)].map(m => m[1]), ["05", "01", "02", "03", "04"]);
assert.match(completed[1], /class="work-meta"><b>05<\/b> \/ <span class="featured-label">Featured<\/span>/);
assert.match(completed[1], /<fieldset class="ranking">.*?synthetic/i);
assert.equal((completed[1].match(/name="priority"/g) ?? []).length, 2);
assert.equal((homepage.match(/<details name="pipeline"/g) ?? []).length, 6);
assert.match(homepage, /healthcare-ai-ethics\/#simulator/);
assert.match(homepage, /id="contact".*?<button[^>]*>.*?<span role="status" aria-live="polite">/s);
assert.equal((scenarios.match(/class="ctx-card"/g) ?? []).length, 5);
assert.match(scenarios, /class="ctx-card" href="\/vrund-portfolio\/healthcare-ai-ethics\/"/);
const times = [...ethics.replaceAll("<!-- -->", "").matchAll(/class="(?:general|deep)-time">[^0-9]*(\d+)/g)].map(match => Number(match[1]));
assert.ok(times.length === 2 && times[0] > 0 && times[1] > times[0], "Expected two increasing static reading times");
assert.match(ethics, /Obermeyer et al\. \(2019\), Figure 1B/);
assert.match(ethics.replaceAll("<!-- -->", ""), /17\.7%.*46\.5%.*28\.8 percentage points/s);
assert.match(ethics, /rel="canonical" href="https:\/\/coder4421\.github\.io\/vrund-portfolio\/healthcare-ai-ethics\/"/);
assert.match(homepage, /id="contact".*?href="https:\/\/github\.com\/coder4421"/s);
const diagramTitles = html => [...html.matchAll(/<figure class="artifact-diagram"><svg [^>]*role="img" aria-label="[^"]+"><title>([^<]+)<\/title>[\s\S]*?<\/svg><figcaption>[^<]+<\/figcaption><\/figure>/g)].map(match => match[1]);
const expectedDiagrams = ["ScreenWise request workflow", "From data to human adoption", "Row split and cluster split compared"];
assert.deepEqual(diagramTitles(home), expectedDiagrams);
assert.deepEqual(diagramTitles(artifact), expectedDiagrams);
assert.deepEqual(diagramTitles(scenarios), [expectedDiagrams[2]]);
assert.doesNotMatch(home, /ml-vs-dl-infographic\.png/);
assert.match(completed[1], /<dt>1-unit baseline<\/dt><dd>68\.8%<\/dd>.*?<dt>2-32-32-1 multilayer network<\/dt><dd>99\.8%<\/dd>/s);
assert.match(completed[1], /two-spirals/i);
assert.match(artifact, /class="benchmark-caption".*?1-unit[^<]*68\.8%[^<]*2–32–32–1[^<]*99\.8%/);
assert.match(homepage, /href="mailto:[^"]+\?subject=Resume%20Request[^"]*"[^>]*>[^<]+@[^<]+<\/a>/);
for (const html of pages.values()) {
  assert.doesNotMatch(html, /href="[^"]*#work"|\/issues\/new|VVrund|[48]\+[48] hidden units/);
}
assert.match(artifact, /id="spirals-title"[^>]*><span[^>]*>2–32–32–1<\/span>/);
assert.match(artifact, /href="https:\/\/github\.com\/coder4421\/vrund-portfolio"[^>]*>[^<]+/);
const forbidden = /Professional reflection|Reflections for this artifact|contact_phone/i;
assert.equal((home + artifact + scenarios).match(forbidden)?.[0], undefined);
assert.ok(readdirSync("out", { recursive: true }).every(file => !/\.pdf$|web3-preview\.html$/i.test(file)));
assert.ok(readdirSync("out", { recursive: true }).every(file => !/playwright|axe|lighthouse|screenshot|\.trace$|\.har$/i.test(file)), "QA artifacts must not enter the public export");
for (const stale of ["This portfolio currently presents 4", "Four published artifacts", "Four portfolio entries", "Artifacts 01–04", "Four coursework artifacts with ten fields", "10-field template"]) {
  assert.ok(![...pages.values(), artifact].some(html => html.includes(stale)), `Stale portfolio content found: ${stale}`);
}
console.log("Verified the static instructor URL, 5 artifact information blocks, 11 slide controls, and public export exclusions.");

for (const file of ["404.html", "404/index.html", "_not-found/index.html"]) {
  const page = readFileSync("out/" + file, "utf8");
  assert.match(page, /href="#main-content"/);
  assert.match(page, /<main[^>]*id="main-content"/);
}
assert.deepEqual([...completed[1].matchAll(/data-artifact="artifact-(\d)"/g)].map(m => m[1]), ["5", "1", "2", "3", "4"]);
const timeline = homepage.match(/id="experience"[^>]*>(.*?)<\/section>/s);
assert.equal(timeline[1].match(/<li>/g).length, 5);
for (const label of ["5 artifacts", "11 slides", "3 project diagrams", "5 roles"]) {
  assert.ok(homepage.replaceAll(/<\/?b>/g, "").includes(label), label);
}
