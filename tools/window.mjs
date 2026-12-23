// Opens the browser that draws. Nothing is served over the network: the page, its photos and its models are handed
// straight to a blank window, and the finished pictures are handed back. So it also works where local addresses are blocked.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const under = (d, ends) => { try { return fs.readdirSync(d).sort().reverse().flatMap((v) => ends.map((e) => path.join(d, v, e))); } catch { return []; } };
/** The browser's own file: CHROME, a normal install, or one that Playwright or Puppeteer downloaded. */
export const findBrowser = () => {
  const h = os.homedir(), P = process.env, play = [P.PLAYWRIGHT_BROWSERS_PATH, path.join(h, '.cache/ms-playwright'), path.join(h, 'Library/Caches/ms-playwright'), P.LOCALAPPDATA && path.join(P.LOCALAPPDATA, 'ms-playwright'), '/ms-playwright', '/root/.cache/ms-playwright'].filter(Boolean), pup = [P.PUPPETEER_CACHE_DIR, path.join(h, '.cache/puppeteer')].filter(Boolean);
  const onPath = (P.PATH ?? '').split(path.delimiter).flatMap((d) => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome', 'chrome-headless-shell', 'microsoft-edge'].map((n) => path.join(d, n)));
  return [P.CHROME, P.PUPPETEER_EXECUTABLE_PATH, P.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/google/chrome/chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ...onPath,
    ...play.flatMap((d) => under(d, ['chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-win/chrome.exe', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium'])), ...pup.flatMap((d) => [...under(path.join(d, 'chrome'), ['chrome-linux64/chrome', 'chrome-win64/chrome.exe']), ...under(path.join(d, 'chrome-headless-shell'), ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-headless-shell-win64/chrome-headless-shell.exe'])])].find((f) => { try { return f && fs.statSync(f).isFile(); } catch { return false; } });
};
/** No graphics chip (a server, a chat's sandbox): draw with the processor. Slower, same pictures. */
export const noChip = () => !!process.env.CI || !!process.env.NO_GPU || (process.platform === 'linux' && !fs.existsSync('/dev/dri'));
export const openBrowser = async (file, wait = 240000) => {
  const { default: pup } = await import('puppeteer-core'), admin = process.platform === 'linux' && process.getuid?.() === 0, args = ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-dev-shm-usage', ...(noChip() ? ['--use-angle=swiftshader'] : [])];
  const go = (more) => pup.launch({ executablePath: file, headless: true, protocolTimeout: wait, args: [...args, ...more] });
  return process.env.CI || admin ? go(['--no-sandbox']) : go([]).catch((e) => { if (process.platform !== 'linux' || !/sandbox/i.test(e.message)) throw e; return go(['--no-sandbox']); });
};
const dataUrl = (f, type) => `data:${type};base64,${fs.readFileSync(f).toString('base64')}`; let photos;
/** Puts the page into a blank window. job: text the page reads. onPicture(number, bytes): called with each finished picture. */
export const fillPage = async (pg, js, { root, job, onPicture } = {}) => {
  const d = path.join(root, 'kit/photos'); photos ??= Object.fromEntries(fs.readdirSync(d).filter((f) => f.endsWith('.jpg')).map((f) => [f.slice(0, -4), dataUrl(path.join(d, f), 'image/jpeg')]));
  if (onPicture) await pg.exposeFunction('keepPicture', (n, b64) => onPicture(n, Buffer.from(b64, 'base64')));
  await pg.evaluate((p, j) => { window.PHOTO_FILES = p; window.JOB = j; }, photos, job); await pg.evaluate(js + '\n;0');
};
export const modelUrl = (f) => dataUrl(f, 'model/gltf-binary');
