import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CalculatorPage extends BasePage {
  // Locators - Playwright locators are lazy and don't need await
  private readonly addToEstimateButton: Locator;
  private readonly estimationModal: Locator;
  private readonly computeEngineOption: Locator;
  private readonly configurationSection: Locator;
  private readonly incrementButton: Locator;
  private readonly costDisplay: Locator;

  constructor(page: Page) {
    super(page, '/products/calculator');

    // Initialize locators using Playwright's best practices
    // Use .first() to handle multiple matching elements
    this.addToEstimateButton = page.locator('span', { hasText: 'Add to estimate' }).first();
    this.estimationModal = page.locator('[aria-label="Add to this estimate"]');
    this.computeEngineOption = page.locator('h2', { hasText: 'Compute Engine' });
    // Use semantic text-based selector instead of brittle class names
    this.configurationSection = page.locator('text=Instances configuration');
    // Find increment button near "Number of instances" - use simpler selector
    this.incrementButton = page.locator('button[aria-label="Increment"]').first();
    this.costDisplay = page.locator('div.egBpsb > span').first();
  }

  // Actions - Playwright auto-waits, no explicit waits needed
  async clickAddToEstimate(): Promise<void> {
    await this.addToEstimateButton.click();
  }

  async waitForEstimationModal(): Promise<void> {
    await this.estimationModal.waitFor({ state: 'visible' });
  }

  async selectComputeEngine(): Promise<void> {
    await this.computeEngineOption.click();
  }

  async waitForConfigurationSection(): Promise<void> {
    await this.configurationSection.waitFor({ state: 'visible' });
  }

  async incrementInstances(count: number): Promise<void> {
    for (let i = 0; i < count; i++) {
      await this.incrementButton.click();
      // Playwright handles waits automatically, but small delay for UI update
      await this.page.waitForTimeout(300);
    }
  }

  async getCostText(): Promise<string> {
    return await this.costDisplay.textContent() ?? '';
  }

  async waitForCostToLoad(): Promise<void> {
    // Wait for cost to change from "--" to actual price
    await expect(this.costDisplay).not.toHaveText('--', { timeout: 15000 });
    // Wait for cost to match price format
    await expect(this.costDisplay).toHaveText(/\$\d+\.\d+/, { timeout: 15000 });
  }

  // Assertions using Playwright's expect
  async verifyOnCalculatorPage(): Promise<void> {
    const url = await this.getUrl();
    expect(url).toContain('/products/calculator');
  }

  async verifyEstimationModalDisplayed(): Promise<void> {
    await expect(this.estimationModal).toBeVisible();
  }

  async verifyConfigurationSectionDisplayed(): Promise<void> {
    await expect(this.configurationSection).toBeVisible();
  }

  async verifyCostDisplayed(expectedCost: string): Promise<void> {
    await expect(this.costDisplay).toHaveText(expectedCost);
  }

  async handleCookieConsent(buttonText: string): Promise<void> {
    try {
      const cookieButton = this.page.locator(`//*[text()="${buttonText}"]`);
      // Check if element exists with timeout
      const isVisible = await cookieButton.isVisible({ timeout: 3000 });
      if (isVisible) {
        await cookieButton.click();
      }
    } catch (error) {
      // Cookie consent not found or already accepted - continue
    }
  }
}

