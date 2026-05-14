import { Page, expect } from "@playwright/test";

export class CasinoPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page;
    }

    async searchForGame(gameName: string){
        await this.page.locator('input[name="search"]').fill(gameName);
        await this.page.waitForTimeout(1_500);
    }

    async openGame(gameName: string){
        const gameCard = this.page.locator(`img[alt*="${gameName}" i]`).first();
        await gameCard.waitFor({state: 'visible'});
        await gameCard.click();
    }

    async validateGameIsRunning(){
        const gameIframe = this.page.locator('iframe[src*="game"], iframe[src*="casino"], .game-container iframe').first();
        await expect(gameIframe).toBeVisible({ timeout: 15_000 });
        const src = await gameIframe.getAttribute('src');
        expect(src, 'Game iframe src should not be empty').toBeTruthy();
    }

}
