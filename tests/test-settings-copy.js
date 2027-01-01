const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const manifest = require("../manifest.json");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const tick = () => new Promise(resolve => setImmediate(resolve));

async function test() {
  const events = {};
  const listener = key => ({ addListener(fn) { events[key] = fn; } });
  const saved = {};
  const clipboard = [];
  const chrome = {
    storage: {
      local: {
        get: async defaults => structuredClone({ ...defaults, ...saved }),
        set: async patch => {
          Object.assign(saved, structuredClone(patch));
          events.changed?.({}, "local");
        }
      },
      onChanged: listener("changed")
    },
    runtime: { onInstalled: listener("install"), onMessage: listener("message") },
    action: { onClicked: listener("toolbar") },
    tabs: { sendMessage: (id, msg) => new Promise(resolve => events.message(msg, {}, resolve)) },
    i18n: { getUILanguage: () => "en", getMessage: key => key }
  };
  vm.runInNewContext(read(manifest.background.service_worker), { chrome });
  await events.install({ reason: "install" });
  assert.equal(Object.keys(saved.websites).length, 10);
  assert.equal(saved.includeStoreSource, true);
  assert.equal(saved.appendBlankLines, true);

  const prefs = {
    includeStoreSource: false, appendBlankLines: false,
    floatingButtonEnabled: true, floatingPosition: { right: 75, bottom: 95 },
    showNotification: false, notificationDuration: 5000,
    websites: { ...saved.websites, momo: false }
  };
  for (const marker of [false, true]) {
    Object.assign(saved, structuredClone(prefs));
    if (marker) saved.copyFormatDefaultsMigrated = true;
    else delete saved.copyFormatDefaultsMigrated;
    await events.install({ reason: "update" });
    for (const key of Object.keys(prefs)) {
      assert.equal(JSON.stringify(saved[key]), JSON.stringify(prefs[key]), key);
    }
    assert.equal(saved.copyFormatDefaultsMigrated, true);
  }

  let host;
  const element = () => ({
    style: {}, setAttribute() {}, classList: { add() {}, toggle() {}, remove() {} },
    addEventListener(key, fn) { events[key] = fn; },
    attachShadow() { return this.shadowRoot = { querySelector: element }; }
  });
  const document = {
    documentElement: { appendChild(el) { if (el.id === "slc-floating-host") host = el; } },
    querySelector: s => s === "h1" ? { textContent: "Test Product" } : null,
    querySelectorAll: () => [], createElement: element, getElementById: () => null
  };
  const ctx = vm.createContext({
    chrome, document, structuredClone, URL, URLSearchParams,
    location: new URL("https://24h.pchome.com.tw/prod/ABC-123?utm_source=test"),
    window: { innerWidth: 1000, innerHeight: 800, addEventListener(key, fn) { events[key] = fn; } },
    MutationObserver: class { observe() {} }, setInterval() {}, setTimeout() {},
    clearTimeout() {}, requestAnimationFrame: fn => fn(),
    navigator: { clipboard: { writeText: async text => clipboard.push(text) } }
  });
  for (const file of manifest.content_scripts[0].js) vm.runInContext(read(file), ctx);
  await tick();
  assert.equal(host.style.display, "block");
  assert.equal(host.style.right, "75px");
  assert.equal(host.style.bottom, "95px");
  for (const includeStoreSource of [true, false]) {
    for (const appendBlankLines of [true, false]) {
      await chrome.storage.local.set({ includeStoreSource, appendBlankLines });
      await tick();
      const expected = (includeStoreSource ? "[PChome 24h購物] " : "") +
        "Test Product\nhttps://24h.pchome.com.tw/prod/ABC-123" + (appendBlankLines ? "\n\n" : "");
      assert.equal((await events.toolbar({ id: 1 })).success, true);
      assert.equal(clipboard.at(-1), expected);
      events.click();
      await tick();
      assert.equal(clipboard.at(-1), expected);
    }
  }
  assert.equal(clipboard.length, 8);
  ctx.location = new URL("https://24h.pchome.com.tw/search?q=test");
  events.popstate();
  assert.equal(host.style.display, "none");
  assert.equal((await events.toolbar({ id: 1 })).error, "PRODUCT_PAGE_NOT_DETECTED");
  assert.equal(clipboard.length, 8);
  ctx.location = new URL("https://24h.pchome.com.tw/prod/ABC-456");
  events.popstate();
  assert.equal(host.style.display, "block");
  await chrome.storage.local.set({ websites: { ...saved.websites, pchome: false } });
  await tick();
  assert.equal(host.style.display, "none");
  assert.equal((await events.toolbar({ id: 1 })).error, "WEBSITE_DISABLED");
  assert.equal(clipboard.length, 8);
  console.log("Settings and copy tests passed.");
}
test();
