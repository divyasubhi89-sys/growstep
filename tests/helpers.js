// Loads GrowStep's browser scripts in Node with a tiny fake page, so logic can be tested.
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

function fakeElement() {
  const el = {
    dataset: {}, style: {}, children: [], className: "", innerHTML: "", textContent: "", value: "",
    classList: { toggle() {}, add() {}, remove() {} },
    appendChild(c) { el.children.push(c); return c; },
    addEventListener() {}, setAttribute() {}, append() {},
    querySelector() { return null; }, querySelectorAll() { return []; }
  };
  return el;
}

function loadApp(files, savedStorage = {}) {
  const store = { ...savedStorage };
  const elements = {};
  const documentElement = { lang: "en", dataset: {} };
  const context = {
    console,
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
    },
    document: {
      documentElement,
      body: fakeElement(),
      querySelector: () => fakeElement(),
      querySelectorAll: () => [],
      getElementById: (id) => (elements[id] = elements[id] || fakeElement()),
      createElement: () => fakeElement(),
      addEventListener() {}
    },
    setTimeout: () => 0
  };
  context.window = context;
  vm.createContext(context);
  // Top-level const/let are not visible as properties, so we read them via a helper.
  files.forEach((f) => {
    vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), context, { filename: f });
  });
  context.__get = (code) => vm.runInContext(code, context);
  context.__store = store;
  return context;
}

module.exports = { loadApp };
