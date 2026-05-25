import { test as setup, expect } from '@playwright/test';
import * as fs from 'fs';
import testData from '../data/testData.json';

const AUTH_FILE = 'auth/storageState.json';

setup('authenticate and save storage state', async ({ page }) => {
  // Ensure auth directory exists
  if (!fs.existsSync('auth')) {
    fs.mkdirSync('auth', { recursive: true });
  }

  const user = testData.users[0];

  await page.goto('https://automationexercise.com/login');
  await expect(page).toHaveURL(/login/);

  // Fill login form
  await page.locator('[data-qa="login-email"]').fill(user.email);
  await page.locator('[data-qa="login-password"]').fill(user.password);
  await page.locator('[data-qa="login-button"]').click();

  // Confirm login was successful
  await expect(page.locator('a:has-text("Logout")')).toBeVisible({ timeout: 15000 });

  // Save storage state
  await page.context().storageState({ path: AUTH_FILE });
  console.log('Auth storage state saved.');
});
