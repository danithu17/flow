const { test, expect } = require('@playwright/test');

async function startApp(page) {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('/');
  await page.locator('#startPlaying').click();
  await expect.poll(async () => Number(await page.locator('#waterStat').innerText())).toBeGreaterThan(0);
  return pageErrors;
}

test('water keeps flowing after drawing a wall; particles do not disappear', async ({ page }) => {
  const pageErrors = await startApp(page);
  const canvas = page.locator('#canvas');
  const box = await canvas.boundingBox();
  expect(box).not.toBeNull();
  const x = box.x + box.width * 0.5;
  const y = box.y + Math.min(190, box.height * 0.34);
  await page.mouse.move(x - 115, y);
  await page.mouse.down();
  await page.mouse.move(x + 115, y, { steps: 24 });
  await page.mouse.up();
  await expect.poll(async () => Number(await page.locator('#wallStat').innerText())).toBeGreaterThan(0);
  await page.waitForTimeout(1400);
  const particles = Number(await page.locator('#waterStat').innerText());
  expect(particles).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);
});

test('clear water restarts from the active stream and reset restores the scene', async ({ page }) => {
  const pageErrors = await startApp(page);
  await page.locator('#clearWater').click();
  await expect.poll(async () => Number(await page.locator('#waterStat').innerText())).toBeGreaterThan(0);
  await page.locator('#resetBtn').click();
  await expect.poll(async () => Number(await page.locator('#waterStat').innerText())).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);
});

test('core tools and guide can be used without runtime errors', async ({ page }) => {
  const pageErrors = await startApp(page);
  for (const tool of ['rect', 'erase', 'move', 'source', 'push', 'swirl', 'splash', 'ball', 'wall']) {
    await page.locator(`[data-tool="${tool}"]`).click();
  }
  await page.locator('#guideBtn').click();
  await page.locator('#coachSkip').click();
  await expect(page.locator('#coach')).not.toHaveClass(/show/);
  expect(pageErrors).toEqual([]);
});
