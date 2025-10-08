import { test, expect } from '@playwright/test';
import { LoginPage, LOGIN_ENDPOINT } from '../../pages/login/LoginPage';

// import loginCredentials
import loginCredentials from '../../fixtures/loginCredentials.json' with { type: 'json' };

const validUsername = loginCredentials.validUser.username;
const validPassword = loginCredentials.validUser.password;
const invalidUsername = loginCredentials.invalidUser.username;
const invalidPassword = loginCredentials.invalidUser.password;


// --- NEW HELPER FUNCTION: Generates a YYYYMMDD_HHMMSS timestamp ---
function getTimestamp() {
    const now = new Date();
    // Format: YYYYMMDD (e.g., 20240115)
    const date = now.toISOString().slice(0, 10).replace(/-/g, ''); 
    // Format: HHMMSS (e.g., 143000)
    const time = now.toTimeString().slice(0, 8).replace(/:/g, ''); 
    return `${date}_${time}`;
}
// ----------------------------------------------------------------------

test.describe('Login Tests', () => {

    let loginPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goTo();
    });


    // --- Screenshot hook added after each test ---
    test.afterEach(async ({ page }, testInfo) => {
        const timestamp = getTimestamp(); // Get current timestamp

        // Construct a safe filename from the test title, prefixed by timestamp
        const filename = `${timestamp}_${testInfo.title.replace(/[^a-zA-Z0-9]+/g, '_')}`;
        
        // Define the path: 'screenshots/{test-title}.png'
        const screenshotPath = `screenshots/${filename}.png`;

        // Take the screenshot and save it
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Screenshot saved for test: ${testInfo.title} at ${screenshotPath}`);
    });

    // --- Test Case 1: Successful Login with Valid Credentials ---
    test('TC-01: Successful Login with Valid Credentials', async ({ page }) => {
        console.log(`Using valid credentials - Username: ${validUsername}, Password: ${validPassword}`);
        await loginPage.login(validUsername, validPassword);
        // Use a RegEx to ensure the full URL does not contain the login endpoint path
        await expect(page).not.toHaveURL(new RegExp(LOGIN_ENDPOINT));
        // Assert that the Dashboard header is visible and has correct text
        const dashboardHeader = loginPage.getDashboardHeaderLocator();
        await expect(dashboardHeader).toBeVisible();
        await expect(dashboardHeader).toHaveText('Dashboard');

        console.log('Login successful, Dashboard header is visible with correct text.');
    });


    // --- Test Case 2: Failed Login with Invalid Credentials ---
    test('TC-02: Failed Login with Invalid Credentials', async ({ page }) => {
        console.log(`Using invalid credentials - Username: ${invalidUsername}, Password: ${invalidPassword}`);
        await loginPage.login(invalidUsername, invalidPassword);
        // Assert that the error message is visible and has correct text
        const errorMessage = loginPage.getErrorMessageLocator();
        await expect(errorMessage).toBeVisible({ timeout: 5000 });
        await expect(errorMessage).toHaveText('Invalid credentials');

        await expect(loginPage.page).toHaveURL(new RegExp(LOGIN_ENDPOINT));

        console.log('Login failed, error message is visible with correct text.');
    });
});