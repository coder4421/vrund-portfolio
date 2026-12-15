import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
assert.equal(require("next/package.json").version, "16.4.6", "Revalidate the static homepage contract before upgrading Next.js");
const { parse } = require("next/dist/compiled/node-html-parser");

const path = "out/index.html";
const html = readFileSync(path, "utf8");
const flight = readFileSync("out/index.txt", "utf8");
assert.doesNotMatch(html, /<!--\$[?!]|<template\b/);

// Header only selects native anchor destinations. Other client components need hydration.
const imports = [...flight.matchAll(/^[\da-f]+:I(.+)$/gm)].map(match => JSON.parse(match[1]));
assert.deepEqual(imports.filter(([, chunks]) => chunks.length).map(([, , name]) => name), ["Header"]);

const doc = parse(html);
const preload = doc.querySelectorAll('link[as="script"]');
assert.equal(preload.length, 1);
const scripts = doc.querySelectorAll("script");
const external = scripts.filter(node => node.hasAttribute("src"));
const chunks = external.map(node => node.getAttribute("src"));
assert.deepEqual(chunks.map(src => src.replace(/^\/vrund-portfolio\/_next\/static\/chunks\/(.+)-[a-f0-9]{16}\.js$/, "$1")),
  ["4bd1b696", "794", "main-app", "app/layout", "polyfills", "webpack"]);
assert.equal(preload[0].getAttribute("href"), chunks.at(-1));
assert.equal(preload[0].getAttribute("rel"), "preload");
const inline = scripts.filter(node => !node.hasAttribute("src"));
const [theme, copy, bootstrap, ...payload] = inline;
assert.equal(theme.id, "portfolio-theme-script");
assert.equal(copy.id, "copy-email-script");
assert.equal(bootstrap.innerHTML, "(self.__next_f=self.__next_f||[]).push([0])");
assert.equal(payload.map(node => {
  const line = node.innerHTML;
  const prefix = "self.__next_f.push(";
  assert.ok(line.startsWith(prefix) && line.endsWith(")"));
  const packet = JSON.parse(line.slice(prefix.length, -1));
  assert.equal(packet.length, 2);
  assert.equal(packet[0], 1);
  return packet[1];
}).join(""), flight);

// Remove only validated elements, without serializing or normalizing the remaining HTML.
let home = html;
for (const node of [...preload, ...external, bootstrap, ...payload].sort((a, b) => b.range[0] - a.range[0])) {
  const [start, end] = node.range;
  home = home.slice(0, start) + home.slice(end);
}
assert.doesNotMatch(home, /__next_f|_next\/static\/chunks\/|<template\b/);
const result = parse(home);
assert.deepEqual(result.querySelectorAll("script").map(node => node.innerHTML), [theme.innerHTML, copy.innerHTML]);
assert.equal(result.querySelector("main.shell.home.hybrid").innerHTML, doc.querySelector("main").innerHTML);
assert.deepEqual(result.querySelectorAll("select, summary, input, button, textarea, form, [role=button]").map(el => el.tagName),
  ["SELECT", "SUMMARY", "INPUT", "INPUT", ...Array(6).fill("SUMMARY"), "BUTTON"]);
assert.ok(result.querySelector("#color-theme") && result.querySelector(".mobile-menu > summary"));
assert.equal(result.querySelectorAll('.ranking input[type="radio"][name="priority"]').length, 2);
assert.equal(result.querySelectorAll('.flow details[name="pipeline"] > summary').length, 6);
assert.match(theme.innerHTML, /portfolio-theme/);
assert.match(copy.innerHTML, /navigator\.clipboard\.writeText/);
assert.equal(result.querySelector(".email-copy button").getAttribute("data-email"), result.querySelector(".contact-email").textContent);
writeFileSync(path, home);
