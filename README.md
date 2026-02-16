# Disclaimer

> This is an educational project.
> Do not consider current solutions as the only correct ones and ready for use on a production project

# ATM JS Intermediate - Test Automation Project

## Setup and Installation

### Prerequisites
- Node.js 14 or higher (currently using v18.20.8)
- npm
- Google Chrome browser

### Installation Steps

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure ChromeDriver:
   The project requires ChromeDriver to match your Chrome browser version. The setup includes:
   - Downloaded ChromeDriver 144 to match Chrome 144
   - Replaced the node_modules ChromeDriver executable with the correct version

   If you upgrade Chrome, you'll need to:
   ```bash
   npx @puppeteer/browsers install chromedriver@stable
   cp chromedriver/win64-<version>/chromedriver-win64/chromedriver.exe node_modules/chromedriver/lib/chromedriver/chromedriver.exe
   ```

4. Environment Configuration:
   Create a `.env` file in the project root:
   ```
   LOCALE=en
   ```

## Running Tests

Execute all tests:
```bash
npm test
```

Run specific test suite (e.g., smoke tests):
```bash
npm test -- --suite smoke
```

## Generate Test Reports

After running tests, generate Allure report:
```bash
npm run report:generate
```

## Project Structure

```
atm-js-intermediate/
├── src/
│   ├── pageObject/         # Page Object Model classes
│   │   ├── BasePage.ts
│   │   └── calculator_page.ts
│   └── tests/              # Test files
│       └── smoke/
│           └── cloud-calculator.tests.ts
├── wdio.conf.js           # WebdriverIO configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies
└── .env                   # Environment variables
```

## Known Issues (To Be Fixed)

### Critical Setup Issues (NOW RESOLVED)
- ✅ ChromeDriver version mismatch - FIXED (replaced with v144)
- ✅ Missing .env file - FIXED (created with LOCALE=en)

### Test Quality Issues (TO BE ADDRESSED)

The tests are now running but have the following quality issues:

1. **Selector Issues:**
   - Cookie consent button selector not finding element (src/tests/smoke/cloud-calculator.tests.ts:13)
   - Hardcoded selectors (e.g., `$('.QiFlid [aria-label="Increment"] .wX4xVc-Bz112c-RLmnJb')`) (src/tests/smoke/cloud-calculator.tests.ts:45)
   - XPath with hardcoded text that may change

2. **Code Quality:**
   - Multiple `@ts-ignore` comments suppressing TypeScript errors (src/tests/smoke/cloud-calculator.tests.ts:11, 20)
   - Mixed assertion libraries (chai and WebdriverIO expect)
   - Improper async/await usage (`.then()` callback in test 2) (src/tests/smoke/cloud-calculator.tests.ts:45-49)
   - Hardcoded wait times (`browser.pause(150)`) (src/tests/smoke/cloud-calculator.tests.ts:33)

3. **Test Design:**
   - Missing proper waits for elements
   - No proper error handling
   - Hardcoded test data (src/tests/smoke/cloud-calculator.tests.ts:51)
   - Tests depend on external website that may change

## Next Steps

1. Fix cookie consent button selector
2. Refactor selectors to be more maintainable
3. Standardize on one assertion library
4. Remove all `@ts-ignore` comments
5. Add proper waits instead of hard pauses
6. Implement proper Page Object Model patterns
7. Add test data management

## Configuration Details

### WebdriverIO Configuration (wdio.conf.js)
- Framework: Mocha
- Browser: Chrome
- Reporters: Spec, Allure
- Services: ChromeDriver
- Base URL: https://cloud.google.com
- Timeout: 30 seconds

### TypeScript Configuration
- Target: ES6
- Strict mode: enabled
- Module: CommonJS
