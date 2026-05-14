import { Page } from "@playwright/test";

export class HomePage {

    readonly page: Page

    constructor(page: Page){
        this.page = page;
    }

    async closeAllWelcomePopups(){
        await this.page.getByText('Use Bonus').waitFor({state: 'visible'});
        await this.page.getByText('Use Bonus').click();
        await this.page.locator('div.css-mra9eb').click() // TODO: Mention this one in the README
        await this.page.locator('[title="End Tutorial"]').click();
        await this.page.getByRole('button', { name: 'Close' }).click();
    }

    async openTheDropdownMenu(){
        await this.page.getByText('DrRoulette').click();
    }

    async logoutTheUser(){
        await this.page.getByText('Logout').click()
        await this.page.locator('#login-popup-button').waitFor({state: 'visible'});
    }

}
