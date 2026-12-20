// Renders the extension icons and store images from store/source with headless Chrome.
// Usage: node scripts/render-assets.mjs [path to Chrome or Edge binary]
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browserPath = process.argv[2] ?? process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const jobs = [
  ...[16, 32, 48].map(size => ({ src: 'icon.html?crop=1', out: `extension/icons/icon${size}.png`, width: size, height: size, transparent: true })),
  { src: 'icon.html', out: 'extension/icons/icon128.png', width: 128, height: 128, transparent: true },
  { src: 'store-logo.html', out: 'store/assets/store-logo-300x300.png', width: 300, height: 300, transparent: true },
  { src: 'screenshot-1-feed.html', out: 'store/assets/screenshot-1-feed-1280x800.png', width: 1280, height: 800 },
  { src: 'screenshot-2-redirect.html', out: 'store/assets/screenshot-2-redirect-1280x800.png', width: 1280, height: 800 },
  { src: 'screenshot-3-privacy.html', out: 'store/assets/screenshot-3-privacy-1280x800.png', width: 1280, height: 800 },
  { src: 'promo-small.html', out: 'store/assets/promo-small-440x280.png', width: 440, height: 280 },
  { src: 'promo-marquee.html', out: 'store/assets/promo-marquee-1400x560.png', width: 1400, height: 560 },
];

const profile = mkdtempSync(join(tmpdir(), 'no-shorts-render-'));
const browser = spawn(browserPath, ['--headless=new', '--no-first-run', '--disable-background-networking',
  '--allow-file-access-from-files', '--hide-scrollbars', '--remote-debugging-pipe', `--user-data-dir=${profile}`, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
const exited = new Promise(r => browser.once('exit', r));

let nextId = 0, buffer = '';
const pending = new Map();
function send(method, params = {}, sessionId) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timed out: ${method}`)); }, 15000);
    pending.set(id, { resolve, reject, timer });
    browser.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
}
browser.stdio[4].setEncoding('utf8');
browser.stdio[4].on('data', chunk => {
  const messages = (buffer + chunk).split('\0');
  buffer = messages.pop();
  for (const raw of messages) {
    const { id, result, error } = JSON.parse(raw);
    const entry = pending.get(id);
    if (!entry) continue;
    pending.delete(id);
    clearTimeout(entry.timer);
    error ? entry.reject(new Error(error.message)) : entry.resolve(result);
  }
});

try {
  const { targetInfos } = await send('Target.getTargets');
  const { sessionId } = await send('Target.attachToTarget', { targetId: targetInfos.find(t => t.type === 'page').targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  const evaluate = async expression => (await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

  for (const job of jobs) {
    await page('Emulation.setDeviceMetricsOverride', { width: job.width, height: job.height, deviceScaleFactor: 1, mobile: false });
    await page('Emulation.setDefaultBackgroundColorOverride', job.transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
    const [file, query = ''] = job.src.split('?');
    await page('Page.navigate', { url: `${pathToFileURL(join(root, 'store/source', file)).href}${query && `?${query}`}` });
    await evaluate(`new Promise(r => { const done = () => document.fonts.ready.then(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(d => i.onload = i.onerror = d)))).then(() => setTimeout(r, 150)); document.readyState === 'complete' ? done() : addEventListener('load', done); })`);
    const { data } = await page('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: job.width, height: job.height, scale: 1 } });
    mkdirSync(dirname(join(root, job.out)), { recursive: true });
    await import('node:fs').then(fs => fs.writeFileSync(join(root, job.out), Buffer.from(data, 'base64')));
    console.log(`${job.out} (${job.width}x${job.height})`);
  }
} finally {
  browser.kill();
  await exited;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
