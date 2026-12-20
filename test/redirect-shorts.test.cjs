const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const script = readFileSync(`${__dirname}/../extension/redirect-shorts.js`, "utf8");

function load(path) {
  const location = {
    href: `https://www.youtube.com${path}`,
    replace(href) {
      this.href = href;
      redirects.push(href);
    },
  };
  const redirects = [];
  const navigation = new EventTarget();
  const document = new EventTarget();
  runInNewContext(script, { location, window: { navigation }, document, URL });
  return { location, redirects, navigation, document };
}

test("opens a direct Short in the regular player with the original timestamp", () => {
  const { redirects } = load("/shorts/dQw4w9WgXcQ/?t=12&v=other#chapter");
  assert.equal(redirects.length, 1);
  const url = new URL(redirects[0]);
  assert.equal(url.pathname, "/watch");
  assert.deepEqual(url.searchParams.getAll("v"), ["dQw4w9WgXcQ"]);
  assert.equal(url.searchParams.get("t"), "12");
  assert.equal(url.hash, "#chapter");
});

test("sends the Shorts feed home and a channel's Shorts tab to its videos", () => {
  for (const path of ["/shorts?source=nav", "/feed/shorts/"]) {
    assert.deepEqual(load(path).redirects, ["https://www.youtube.com/"]);
  }
  for (const channel of ["/@creator", "/channel/UC123", "/c/creator", "/user/creator"]) {
    assert.deepEqual(load(`${channel}/shorts`).redirects, [`https://www.youtube.com${channel}/videos`]);
  }
});

test("leaves normal videos, searches, and unrelated paths alone", () => {
  for (const path of ["/watch?v=dQw4w9WgXcQ", "/results?search_query=shorts", "/shorts-example", "/shorts/invalid"]) {
    assert.deepEqual(load(path).redirects, []);
  }
});

test("handles in-page navigation and does not redirect again on route completion", () => {
  const { location, redirects, navigation, document } = load("/");
  location.href = "https://www.youtube.com/shorts/dQw4w9WgXcQ";
  navigation.dispatchEvent(new Event("currententrychange"));
  document.dispatchEvent(new Event("yt-navigate-finish"));
  assert.deepEqual(redirects, ["https://www.youtube.com/watch?v=dQw4w9WgXcQ"]);
});
