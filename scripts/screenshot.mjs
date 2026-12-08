/**
 * Capture fresh desktop + mobile screenshots for portfolio entries.
 * Run: node scripts/screenshot.mjs
 */

import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.join(__dirname, '..', 'public', 'assets');

const SITES = [
  {
    url: 'https://rdlphotography.traha.app/',
    desktop: 'rdl-desktop.webp',
    mobile: 'rdl-mobile.webp',
  },
  {
    url: 'https://xiarajourney.traha.app/',
    desktop: 'xiara-desktop.webp',
    mobile: 'xiara-mobile.webp',
  },
  {
    url: 'https://budgetfleet.traha.app/admin',
    desktop: 'budgetfleet-desktop.webp',
    mobile: 'budgetfleet-mobile.webp',
  },
  {
    url: 'https://bakebyc.traha.app',
    desktop: 'bakebyc-desktop.webp',
    mobile: 'bakebyc-mobile.webp',
  },
  {
    url: 'https://mivo.traha.app',
    desktop: 'mivo-desktop.webp',
    mobile: 'mivo-mobile.webp',
  },
];

async function capture() {
  const browser = await chromium.launch();

  for (const site of SITES) {
    console.log(`\nCapturing ${site.url}...`);

    // Desktop
    const desktopCtx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
    const desktopPage = await desktopCtx.newPage();
    await desktopPage.goto(site.url, { waitUntil: 'load', timeout: 60000 });
    await desktopPage.waitForTimeout(2500); // let animations settle
    await desktopPage.screenshot({
      path: path.join(ASSETS, site.desktop),
      type: 'webp',
      quality: 90,
      clip: { x: 0, y: 0, width: 1400, height: 900 },
    });
    console.log(`  ✓ Desktop → ${site.desktop}`);
    await desktopCtx.close();

    // Mobile
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(site.url, { waitUntil: 'load', timeout: 60000 });
    await mobilePage.waitForTimeout(2500);
    await mobilePage.screenshot({
      path: path.join(ASSETS, site.mobile),
      type: 'webp',
      quality: 90,
      clip: { x: 0, y: 0, width: 390, height: 844 },
    });
    console.log(`  ✓ Mobile  → ${site.mobile}`);
    await mobileCtx.close();
  }

  await browser.close();
  console.log('\nDone.');
}

capture().catch((err) => {
  console.error(err);
  process.exit(1);
});
