import { test, expect } from '@playwright/test';
import { CalculatorPage } from '../../pageObject/calculator_page';

// Visual (screenshot) tests for Cloud Calculator

test.describe('Visual tests - Cloud Calculator', () => {
  test.beforeEach(async ({ page }) => {
    const calculator = new CalculatorPage(page);
    // Open calculator with English UI
    await page.goto('/products/calculator?hl=en');
    await calculator.handleCookieConsent('Accept all');
  });

  // Page-level visual comparison: full page screenshot vs baseline
  test('page screenshot matches baseline', async ({ page }) => {
    // Wait for main content to load
    await page.waitForLoadState('networkidle');
    // Optionally wait for a specific element to ensure page stability
    const computeEngine = page.locator('h2', { hasText: 'Compute Engine' }).first();
    await expect(computeEngine).toBeVisible({ timeout: 15000 });

    // Full page screenshot comparison - baseline name: calculator-page.png
    await expect(page).toHaveScreenshot('calculator-page.png', { fullPage: true });
  });

  // Element-level visual comparison: specific block vs baseline
  test('compute engine block matches baseline', async ({ page }) => {
    const computeEngine = page.locator('h2', { hasText: 'Compute Engine' }).first();
    await expect(computeEngine).toBeVisible({ timeout: 15000 });

    // Element screenshot comparison - baseline name: compute-engine.png
    await expect(computeEngine).toHaveScreenshot('compute-engine.png');
  });
