import { test, expect } from '@playwright/test';
import { PageManager } from '../page-object/pageManager';

test.beforeEach(async({page}) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Razed/);
})

test('should search for Sweet Bonanza and open the game', async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().casinoLobby();
  await pm.onCasinoPage().searchForGame('Sweet Bonanza');
  await pm.onCasinoPage().openGame('Sweet Bonanza');
  await pm.onCasinoPage().validateGameIsRunning();
});
