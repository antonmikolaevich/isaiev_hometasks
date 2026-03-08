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

  // Tests will be added incrementally
});
