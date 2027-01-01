const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const manifest = require("../manifest.json");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const locales = ["en", "zh_TW", "zh_CN", "ja", "ko", "fr", "es"];
const messages = code => JSON.parse(read("_locales/" + code + "/messages.json"));
const defaults = messages(manifest.default_locale);
const keys = Object.keys(defaults).sort();
const refs = new Set();
function collect(text, pattern) {
  for (const [, key] of text.matchAll(pattern)) refs.add(key);
}
collect(read("manifest.json"), /__MSG_(\w+)__/g);
collect(read(manifest.options_page), /data-i18n="(\w+)"/g);
const options = read("options/options.js");
const content = read("content/content.js");
for (const src of [options, content, read(manifest.background.service_worker)]) {
  collect(src, /(?:getMessage|\bt)\("(\w+)"/g);
}
collect(options.match(/const WEBSITE_NAMES = \{[^}]+\}/)[0], /:\s*"(\w+)"/g);
collect(content.match(/const messageKeys = \{[^}]+\}/)[0], /:\s*"(\w+)"/g);
for (const key of refs) assert.ok(defaults[key], "Missing default message " + key);
for (const code of locales) {
  const dict = messages(code);
  assert.deepEqual(Object.keys(dict).sort(), keys, code);
  for (const key of keys) {
    const entry = dict[key];
    assert.ok(entry.message.trim(), code + "/" + key);
    assert.deepEqual(entry.placeholders, defaults[key].placeholders, code + "/" + key);
    const slots = msg => (msg.match(/\$\w+\$|\$\d+/g) || []).sort();
    assert.deepEqual(slots(entry.message), slots(defaults[key].message), code + "/" + key);
  }
}
console.log(locales.length + " locales, " + keys.length + " keys, " + refs.size + " references checked.");
