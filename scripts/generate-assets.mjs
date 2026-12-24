#!/usr/bin/env node
// Generates crisp Swiss Neobrutalist PNG assets (og-cover.png 1200x630 and 3 quote cards 1080x1080)
// using the local Playwright Chromium runtime and self-hosted Onest WOFF2 fonts (zero external CDN calls).

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
process.env.PLAYWRIGHT_BROWSERS_PATH = process.env.PLAYWRIGHT_BROWSERS_PATH || '/Users/sergeiriazanov/.local/share/desktop-browser-qa/browsers';
const { chromium } = require('/Users/sergeiriazanov/.local/share/desktop-browser-qa/runtime/node_modules/playwright');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const siteDir = path.join(root, 'site');
const fontsDir = path.join(siteDir, 'fonts');
const cardsDir = path.join(siteDir, 'cards');
fs.mkdirSync(cardsDir, { recursive: true });

const cyrFontB64 = fs.readFileSync(path.join(fontsDir, 'onest-cyrillic-var.woff2')).toString('base64');
const latFontB64 = fs.readFileSync(path.join(fontsDir, 'onest-latin-var.woff2')).toString('base64');

const fontFaceCss = `
@font-face {
  font-family: 'Onest';
  font-style: normal;
  font-weight: 400 900;
  src: url(data:font/woff2;base64,${cyrFontB64}) format('woff2');
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}
@font-face {
  font-family: 'Onest';
  font-style: normal;
  font-weight: 400 900;
  src: url(data:font/woff2;base64,${latFontB64}) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Onest', sans-serif; -webkit-font-smoothing: antialiased; }
`;

// OG Cover 1200x630 — Prompt #2 visual metaphor: diverging vertical black columns on modular grid + signal red accent + clean typography left
const ogHtml = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>
${fontFaceCss}
body {
  width: 1200px; height: 630px; background: #F7F6F2; color: #111111;
  position: relative; overflow: hidden;
  border: 14px solid #111111;
  display: grid; grid-template-columns: 760px 1fr;
}
.left {
  padding: 52px 54px 48px;
  border-right: 4px solid #111111;
  display: flex; flex-direction: column; justify-content: space-between;
  position: relative; z-index: 2;
}
.top {
  display: flex; align-items: center; justify-content: space-between;
  padding-bottom: 22px; border-bottom: 3px solid #111111;
}
.logo { font-size: 36px; font-weight: 900; letter-spacing: -0.04em; }
.logo span { color: #D93025; }
.badge { font-size: 16px; font-weight: 800; letter-spacing: 0.09em; text-transform: uppercase; color: #575B5F; }
h1 {
  font-size: 66px; font-weight: 900; line-height: 1.03; letter-spacing: -0.03em;
  margin-top: 26px;
}
h1 .red { color: #D93025; display: block; margin-top: 8px; }
.sub {
  margin-top: 20px; margin-bottom: 18px; font-size: 24px; font-weight: 500; line-height: 1.38; color: #111111; max-width: 600px;
}
.foot {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 20px; border-top: 3px solid #111111;
  font-size: 18px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
}
.foot .tag { background: #D93025; color: #FFFFFF; padding: 8px 16px; }
.right {
  position: relative; background: #F7F6F2; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
</style></head>
<body>
  <div class="left">
    <div class="top">
      <div class="logo">НЕТ<span>+</span></div>
      <div class="badge">0 ТРЕКИНГА · 100% МИРНО</div>
    </div>
    <div>
      <h1>Диктатура держится на согласии.<span class="red">Забери своё.</span></h1>
      <p class="sub">10 безопасных действий, которые каждый день лишают беззаконие опоры.</p>
    </div>
    <div class="foot">
      <span>VOSSTANIE.COM</span>
      <span class="tag">3,5% · 10 ШАГОВ</span>
    </div>
  </div>
  <div class="right">
    <!-- Swiss graphic metaphor: diverging vertical black columns breaking out from pressure + signal red axis -->
    <svg width="412" height="602" viewBox="0 0 412 602" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Modular grid -->
      <path d="M103 0V602M206 0V602M309 0V602M0 150H412M0 301H412M0 452H412" stroke="#111111" stroke-opacity="0.16" stroke-width="2"/>
      <!-- Vertical columns diverging cleanly from center -->
      <rect x="40" y="54" width="28" height="494" fill="#111111" transform="rotate(-8.5 54 301)"/>
      <rect x="86" y="54" width="28" height="494" fill="#111111" transform="rotate(-5.5 100 301)"/>
      <rect x="134" y="54" width="28" height="494" fill="#111111" transform="rotate(-2.5 148 301)"/>
      <!-- Signal red geometric wedge / breaking pillar -->
      <rect x="192" y="42" width="28" height="518" fill="#D93025"/>
      <rect x="250" y="54" width="28" height="494" fill="#111111" transform="rotate(2.5 264 301)"/>
      <rect x="298" y="54" width="28" height="494" fill="#111111" transform="rotate(5.5 312 301)"/>
      <rect x="344" y="54" width="28" height="494" fill="#111111" transform="rotate(8.5 358 301)"/>
    </svg>
  </div>
</body></html>`;

const quotes = [
  {
    file: 'quote-1.png',
    num: '01',
    bg: '#F7F6F2',
    ink: '#111111',
    muted: '#575B5F',
    bar: '#D93025',
    text: 'Автократии побеждают насилием, но проигрывают, когда миллионы просто перестают им помогать.'
  },
  {
    file: 'quote-2.png',
    num: '02',
    bg: '#111111',
    ink: '#F7F6F2',
    muted: '#B5B5AE',
    bar: '#D93025',
    text: 'Страх держит людей поодиночке. Одного маленького шага достаточно, чтобы увидеть: нас больше.'
  },
  {
    file: 'quote-3.png',
    num: '03',
    bg: '#D93025',
    ink: '#FFFFFF',
    muted: '#F7DFDD',
    bar: '#111111',
    text: 'Насилие — их поле игры. Мирное неповиновение, юмор и солидарность — поле, на котором они слепы.'
  }
];

function quoteCardHtml(q) {
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>
${fontFaceCss}
body {
  width: 1080px; height: 1080px; background: ${q.bg}; color: ${q.ink};
  padding: 64px; display: flex;
}
.frame {
  flex: 1; border: 12px solid ${q.ink}; padding: 64px;
  display: flex; flex-direction: column; justify-content: space-between;
}
.top {
  display: flex; justify-content: space-between; align-items: center;
  padding-bottom: 28px; border-bottom: 4px solid ${q.ink};
  font-size: 26px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${q.muted};
}
.quote {
  font-size: 62px; font-weight: 900; line-height: 1.14; letter-spacing: -0.025em;
}
.bar { width: 160px; height: 16px; background: ${q.bar}; margin-top: 44px; }
.bottom {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 28px; border-top: 4px solid ${q.ink};
  font-size: 32px; font-weight: 900; letter-spacing: -0.02em;
}
.bottom .sub { font-size: 24px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${q.muted}; }
</style></head>
<body>
  <div class="frame">
    <div class="top">
      <span>МИРНОЕ НЕПОВИНОВЕНИЕ</span>
      <span>№ ${q.num}</span>
    </div>
    <div>
      <p class="quote">«${q.text}»</p>
      <div class="bar"></div>
    </div>
    <div class="bottom">
      <span>НЕТ+</span>
      <span class="sub">100% МИРНОЕ ДЕЙСТВИЕ</span>
    </div>
  </div>
</body></html>`;
}

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(ogHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(siteDir, 'og-cover.png') });
  console.log('Generated site/og-cover.png (1200x630)');

  await page.setViewportSize({ width: 1080, height: 1080 });
  for (const q of quotes) {
    await page.setContent(quoteCardHtml(q), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(cardsDir, q.file) });
    console.log('Generated site/cards/' + q.file + ' (1080x1080)');
  }
} finally {
  await browser.close();
}
