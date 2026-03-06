import { Page, Locator, expect } from '@playwright/test';
 
export class BankLoginPage {
  readonly page: Page;
  readonly bankLogo: Locator;
  readonly pageTitle: Locator;
  readonly usernameInput: Locator;
  readonly usernameError: Locator;
  readonly passwordInput: Locator;
  readonly passwordError: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly loginButton: Locator;
  readonly clearButton:Locator;
  readonly globalError: Locator;
 
  constructor(page: Page) {
    this.page = page;
 
   
    this.bankLogo = page.locator(`#logo-wrapper`);
    this.pageTitle = page.locator(`#app-title`);
 
    this.usernameInput = page.locator(`[placeholder="Enter your username"]`);
    this.usernameError = page.locator(`#username-error`);
    this.passwordInput = page.locator(`[placeholder="Enter your password"]`);
    this.passwordError = page.locator(`#password-error`);
    this.rememberMeCheckbox = page.locator(`#remember-me`);
 
    this.loginButton = page.locator(`#login-btn`);
    this.clearButton = page.locator(`#clear-btn`);
    this.globalError = page.locator(`#alert-message`);
 
  }
 
  async goto() {
    await this.page.goto(`${process.env.baseUrl}`);
    // await this.page.goto(`https://www.qaplayground.com/bank`);
  }
 
  async login(username: string, password: string) {
    await this.usernameInput.pressSequentially(username);
    await this.passwordInput.pressSequentially(password);
    await this.loginButton.click();
  }
 
  async clickLoginWithoutEntering() {
    await this.loginButton.click();
  }
 
  async clearFields() {
    await this.clearButton.click();
  }
 
  async toggleRememberMe() {
 
    await this.rememberMeCheckbox.click();
    await this.rememberMeCheckbox.waitFor({timeout:4000});
  }
 
  async isRememberMeChecked(): Promise<boolean> {
    return await this.rememberMeCheckbox.isChecked();
  }
 
  async assertOnLoginPage() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.clearButton).toBeVisible();
  }
 
  async assertGlobalErrorMessage(expected: string) {
    await expect(this.globalError).toBeVisible();
    if (expected) {
      await expect(this.globalError).toHaveText(expected);
    }
  }
 
  async assertFieldErrorMessages(opts: { userMsg?: string; passMsg?: string } = {}) {
    const { userMsg, passMsg } = opts;
    if (userMsg) {
      await expect(this.usernameError).toBeVisible();
      await expect(this.usernameError).toHaveText(userMsg);
    }
    if (passMsg) {
      await expect(this.passwordError).toBeVisible();
      await expect(this.passwordError).toHaveText(passMsg);
    }
  }
 
  async getUsernameValue(): Promise<string> {
    return (await this.usernameInput.inputValue()) ?? '';
  }
 
  async getPasswordValue(): Promise<string> {
    return (await this.passwordInput.inputValue()) ?? '';
  }
 
  async assertPasswordMasked() {
    await expect(this.passwordInput).toHaveAttribute('type', 'password');
  }
}