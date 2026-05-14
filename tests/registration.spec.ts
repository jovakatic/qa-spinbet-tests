import { test, expect } from '@playwright/test';
import { PageManager } from '../page-object/pageManager';

test.beforeEach(async({page}) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Razed/);
})

test('should successfully register a user', async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideNewUserCredentialsAndSubmit();
  await pm.onHomePage().closeAllWelcomePopups();
  await pm.onHomePage().openTheDropdownMenu();
  await pm.onHomePage().logoutTheUser();
});

test('should not accept usernames which are shorter than two characters', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideInvalidUsername();
  await pm.onSignUpModal().validateUsernameNotification();
})

test('should only accept vaild email format input', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideInvalidEmail();
  await pm.onSignUpModal().validateEmailNotification();
})

test('should not accept passwords which are shorter than eight characters', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideShortPassword();
  await pm.onSignUpModal().validatePasswordNotification();
})

test('should detect a duplicate username', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideDuplicateUsernameAndSubmit();
  await pm.onSignUpModal().validateDuplicateUsernameNotification();
})

test('should detect a duplicate email', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideDuplicateEmailAndSubmit();
  await pm.onSignUpModal().validateDuplicateEmailNotification();
})

test('should only accept registration if the terms and conditions are checked', async({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().signUpModal();
  await pm.onSignUpModal().provideValidCredentialsWithoutAcceptingTerms();
  await pm.onSignUpModal().validateRegisterButtonRejectsSubmission();
})
