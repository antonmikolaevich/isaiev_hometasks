import { BasePage } from './BasePage';

export class CalculatorPage extends BasePage {
  constructor() {
    super('/products/calculator');
  }

  // Locators (removed unused welcomeElements)

  private addToEstimateButton() {
    return $('//span[text()="Add to estimate"]');
  }

  private estimationModal() {
    return $('[aria-label="Add to this estimate"]');
  }

  private computeEngineOption() {
    return $('//h2[text()="Compute Engine"]');
  }

  private configurationSection() {
    return $('span.U4lDT');
  }

  private incrementButton() {
    return $('.QiFlid [aria-label="Increment"] .wX4xVc-Bz112c-RLmnJb');
  }

  private costDisplay() {
    return $('//div[@class="egBpsb"]/child::span[1]');
  }

  // Actions
  async clickAddToEstimate(): Promise<void> {
    const button = await this.addToEstimateButton();
    await button.waitForDisplayed({ timeout: 10000 });
    await button.waitForClickable();
    await button.click();
  }

  async waitForEstimationModal(): Promise<void> {
    const modal = await this.estimationModal();
    await modal.waitForDisplayed({ timeout: 10000 });
  }

  async selectComputeEngine(): Promise<void> {
    const option = await this.computeEngineOption();
    await option.waitForDisplayed({ timeout: 10000 });
    await option.waitForClickable();
    await option.click();
  }

  async waitForConfigurationSection(): Promise<void> {
    const section = await this.configurationSection();
    await section.waitForDisplayed({ timeout: 10000 });
  }

  async incrementInstances(count: number): Promise<void> {
    const button = await this.incrementButton();
    await button.waitForClickable({ timeout: 10000 });
    for (let i = 0; i < count; i++) {
      await button.click();
      await browser.pause(500); // Small pause between clicks for UI to update
    }
  }

  async getCostText(): Promise<string> {
    const cost = await this.costDisplay();
    await cost.waitForDisplayed({ timeout: 10000 });
    return await cost.getText();
  }

  // Assertions
  async verifyOnCalculatorPage(): Promise<void> {
    const url = await browser.getUrl();
    expect(url).toContain('/products/calculator');
  }

  async verifyEstimationModalDisplayed(): Promise<void> {
    const modal = await this.estimationModal();
    await expect(modal).toBeDisplayed();
  }

  async verifyConfigurationSectionDisplayed(): Promise<void> {
    const section = await this.configurationSection();
    await expect(section).toBeDisplayed();
  }

  async verifyCostDisplayed(expectedCost: string): Promise<void> {
    const cost = await this.costDisplay();
    await expect(cost).toHaveText(expectedCost);
  }

  async handleCookieConsent(buttonText: string): Promise<void> {
    try {
      const cookieButton = await $(`//*[text()="${buttonText}"]`);
      if (await cookieButton.isExisting()) {
        await cookieButton.click();
      }
    } catch (error) {
      // Cookie consent not found or already accepted
    }
  }
}

