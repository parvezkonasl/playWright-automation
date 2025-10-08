import { expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

// const LOGIN_ENDPOINT = '/web/index.php/auth/login';

export const LOGIN_ENDPOINT = '/web/index.php/auth/login';

export class LoginPage extends BasePage{

    constructor(page){
        super(page);

        // Locators
        this.usernameInput = page.locator('[name="username"]');
        this.passwordInput = page.locator('[name="password"]');
        this.loginButton = page.getByRole('button', { name: 'Login' });

        // Assertion Locators
        this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard', level: 6 });
        this.errorMessage = page.locator('.oxd-alert-content-text'); // Example: error message class
    }

    async goTo() {
        // Passes only the relative path to BasePage.goTo()
        await super.goTo(LOGIN_ENDPOINT); 
    }

    async login(username, password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    getDashboardHeaderLocator(){
        return this.dashboardHeader;
    }

    getErrorMessageLocator(){
        return this.errorMessage;
    }


}