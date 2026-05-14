import { Page } from "@playwright/test";

export class NavigationPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page;
    }

    async signUpModal(){
        await this.page.getByText('Sign Up').isVisible();
        await this.page.getByText('Sign Up').click();
        await this.page.getByRole('button', {name: 'Registration'}).isVisible();
    }

    async casinoLobby(){
        await this.page.goto('/casino');
        await this.page.waitForLoadState('domcontentloaded');
    }

}
