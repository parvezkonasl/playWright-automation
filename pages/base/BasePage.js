import { expect } from '@playwright/test'; // Changed require to import

/**
 * BasePage serves as the parent class for all other Page Objects.
 * It contains common methods and locators that are shared across the application.
 */

export class BasePage{
    constructor(page){
        this.page = page;
    }

    async goTo(relativePath){
        await this.page.goto(relativePath);
    }
}