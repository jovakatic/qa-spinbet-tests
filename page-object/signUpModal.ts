import { Page, expect } from "@playwright/test";
import { faker } from '@faker-js/faker';

export class SignUpModal {

    readonly page: Page

    constructor(page: Page){
        this.page = page;
    }

    async provideNewUserCredentialsAndSubmit(){
        await this.page.locator('#Username').fill(await this.generateUsername());
        await this.page.locator('#Email').fill(await this.generateEmail());
        await this.page.locator('#Password').fill('DevBaba2020!'); // TODO: Pull to .env
        await this.page.locator('[type="checkbox"]').check();
        await this.page.locator('.form-provider-register button:has-text("Register")').click();
    }

    async provideInvalidUsername(){
        await this.page.locator('#Username').fill('a');
    }

    async validateUsernameNotification(){
        await this.page.locator('#Email').click();
        const invalidUsernameNotification = await this.page.locator('p:has-text("Username must not be less than 2 characters.")');
        expect(invalidUsernameNotification).toHaveText('Username must not be less than 2 characters.');
    }

    async provideInvalidEmail(){
        await this.page.locator('#Username').fill(await this.generateUsername());
        await this.page.locator('#Email').fill('notanemail');
    }

    async validateEmailNotification(){
        await this.page.locator('#Password').click();
        // TODO: Verify the exact error text against the live site
        const invalidEmailNotification = await this.page.locator('p:has-text("Email must be a valid email.")');
        await expect(invalidEmailNotification).toHaveText('Email must be a valid email.');
    }

    async provideShortPassword(){
        await this.page.locator('#Username').fill(await this.generateUsername());
        await this.page.locator('#Email').fill(await this.generateEmail());
        await this.page.locator('#Password').fill('Abc1!');
    }

    async validatePasswordNotification(){
        await this.page.locator('#Username').click();
        // TODO: Verify the exact error text against the live site
        const invalidPasswordNotification = await this.page.locator('p:has-text("Password must not be less than 8 characters.")');
        await expect(invalidPasswordNotification).toHaveText('Password must not be less than 8 characters.');
    }

    async provideDuplicateUsernameAndSubmit(){
        // TODO: Replace with a real seeded test account that exists on staging
        await this.page.locator('#Username').fill('DrRoulette000');
        await this.page.locator('#Email').fill(await this.generateEmail());
        await this.page.locator('#Password').fill('DevBaba2020!');
        await this.page.locator('[type="checkbox"]').check();
        await this.page.locator('.form-provider-register button:has-text("Register")').click();
    }

    async validateDuplicateUsernameNotification(){
        // TODO: Verify the exact error text against the live site
        const duplicateNotification = await this.page.locator('p:has-text("Username already exists.")');
        await expect(duplicateNotification).toHaveText('Username already exists.');
    }

    async provideDuplicateEmailAndSubmit(){
        // TODO: Replace with a real seeded test account that exists on staging
        await this.page.locator('#Username').fill(await this.generateUsername());
        await this.page.locator('#Email').fill('babicivan1337@gmail.com');
        await this.page.locator('#Password').fill('DevBaba2020!');
        await this.page.locator('[type="checkbox"]').check();
        await this.page.locator('.form-provider-register button:has-text("Register")').click();
    }

    async validateDuplicateEmailNotification(){
        // TODO: Verify the exact error text against the live site
        const duplicateNotification = await this.page.locator('p:has-text("Email already exists.")');
        await expect(duplicateNotification).toHaveText('Email already exists.');
    }

    async provideValidCredentialsWithoutAcceptingTerms(){
        await this.page.locator('#Username').fill(await this.generateUsername());
        await this.page.locator('#Email').fill(await this.generateEmail());
        await this.page.locator('#Password').fill('DevBaba2020!');
    }

    async validateRegisterButtonRejectsSubmission(){
        await this.page.locator('.form-provider-register button:has-text("Register")').click();
        await expect(this.page.locator('.form-provider-register')).toBeVisible();
    }

    private async generateUsername(){
        return`DrRoulette${faker.number.int({ min: 0, max: 999 }).toString().padStart(3, '0')}`;
    }

    private async generateEmail(){
        const rand = faker.number.int({ min: 0, max: 999 }).toString().padStart(3, '0');
        return `babicivan1337+${rand}@gmail.com`;
    }

}
