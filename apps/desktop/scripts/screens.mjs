// Captures every main screen against the mock backend, for design before/after comparisons.
// Usage: node scripts/screens.mjs <out-dir> [base-url]
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const out = process.argv[2] ?? 'screens';
const base = process.argv[3] ?? 'http://localhost:5173';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
for (const theme of ['dark', 'light']) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    colorScheme: theme,
  });
  const shot = (name) => page.screenshot({ path: `${out}/${theme}-${name}.png` });
  await page.goto(base);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await shot('1-welcome');
  await page.getByRole('button', { name: /^Open repository/ }).click();
  await page.getByRole('button', { name: 'Stage all', exact: true }).waitFor();
  await shot('2-repo-staging');
  await page.getByRole('button', { name: 'M README.md', exact: true }).click();
  await page.waitForTimeout(300);
  await shot('3-diff-working');
  await page.getByRole('button', { name: 'Graph', exact: true }).click();
  await page.getByRole('option', { name: /Change number 4998/ }).click();
  await page.waitForTimeout(300);
  await shot('4-commit-details');
  await page.getByRole('option', { name: /Change number 4998/ }).click({ button: 'right' });
  await page.waitForTimeout(200);
  await shot('5-context-menu');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+K');
  await page.waitForTimeout(200);
  await shot('6-command-palette');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.waitForTimeout(200);
  await shot('7-settings');
  await page.close();
}
await browser.close();
