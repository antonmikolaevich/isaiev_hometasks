import "dotenv/config";
import { CalculatorPage } from "../../pageObject/calculator_page";

const calculatorPage = new CalculatorPage();
const COOKIE_BUTTON_TEXT = process.env['LOCALE'] === 'en' ? 'OK, got it' : 'OK';
const EXPECTED_COST = '$417.30';

describe('Cloud Calculator', () => {
  before(async () => {
    await calculatorPage.open();
    await calculatorPage.handleCookieConsent(COOKIE_BUTTON_TEXT);
  });

  it('Should be able to add new entities into the calculator', async () => {
    await calculatorPage.open();
    await calculatorPage.verifyOnCalculatorPage();

    await calculatorPage.clickAddToEstimate();

    await calculatorPage.waitForEstimationModal();
    await calculatorPage.verifyEstimationModalDisplayed();

    await calculatorPage.selectComputeEngine();

    await calculatorPage.waitForConfigurationSection();
    await calculatorPage.verifyConfigurationSectionDisplayed();
  });

  it('Should be able to add two new instances and verify cost', async () => {
    await calculatorPage.incrementInstances(2);
    await calculatorPage.verifyCostDisplayed(EXPECTED_COST);
  });
});
