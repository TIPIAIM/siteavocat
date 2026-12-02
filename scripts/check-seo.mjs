import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { canonicalUrl, PAGE_SEO, SITE_URL } from "../src/seoConfig.js";

const xml = readFileSync("dist/sitemap.xml", "utf8");
assert.ok(xml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
const rewrites = JSON.parse(readFileSync("vercel.json", "utf8")).rewrites;
for (const value of urls) {
  const url = new URL(value);
  assert.equal(url.origin, SITE_URL);
  const destination = (url.pathname === "/" ? "" : url.pathname) + "/index.html";
  const html = readFileSync("dist" + destination, "utf8");
  assert.equal((html.match(/<title>/g) || []).length, 1, `${value}: title count`);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${value}: canonical count`);
  assert.ok(html.includes(`href="${value}"`), `${value}: canonical mismatch`);
  assert.ok(html.includes('name="description"'), `${value}: missing description`);
  assert.ok(html.includes('<h1>'), `${value}: missing readable content`);
  assert.ok(!html.includes('content="noindex'), `${value}: noindex in sitemap`);
  assert.ok(html.includes('data-rh="true"'), `${value}: unmanaged metadata`);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([^]*?)<\/script>/g)];
  assert.ok(schemas.length, `${value}: missing JSON-LD`);
  for (const schema of schemas) JSON.parse(schema[1]);
  if (url.pathname !== "/") assert.ok(rewrites.some((rule) => rule.source === url.pathname && rule.destination === destination), `${value}: missing deployment rewrite`);
}
for (const path of Object.keys(PAGE_SEO)) assert.ok(urls.includes(SITE_URL + path));
assert.equal(canonicalUrl("/contact/?utm_source=test#form"), SITE_URL + "/contact");
assert.equal(canonicalUrl("/accueil"), SITE_URL + "/");
assert.ok(!urls.includes(SITE_URL + "/accueil"));
assert.ok(!urls.includes(SITE_URL + "/asistance"));
assert.ok(existsSync("dist/img/aodurl.png"));
assert.ok(readFileSync("dist/robots.txt", "utf8").includes(SITE_URL + "/sitemap.xml"));
console.log(`SEO validated: ${urls.length} pages, metadata, canonical URLs, JSON-LD, sitemap and deployment routes.`);
