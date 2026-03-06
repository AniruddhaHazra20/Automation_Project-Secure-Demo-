import { Page, Locator, expect } from "@playwright/test";

export class AddAccount {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly pageSubtitle: Locator
    readonly accountNameInput: Locator;
    readonly accountTypeDropdown: Locator;
    readonly initialBalanceInput: Locator;
    readonly activeRadioButton: Locator;
    readonly inactiveRadioButton: Locator;
    readonly enableOverdraftCheckbox: Locator;
    readonly cancelButton: Locator;
    readonly saveAccountButton: Locator;
    // accname: string;


    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator(`[data-testid="modal-title"]`);
        this.pageSubtitle = page.locator(`#modal-description`);
        this.accountNameInput = page.locator(`[name="accountName"]`);
        this.accountTypeDropdown = page.locator(`#account-type-field>select`);
        this.initialBalanceInput = page.locator(`#initial-balance`);
        this.activeRadioButton = page.locator(`#status-active`);
        this.inactiveRadioButton = page.locator(`#status-inactive`);
        this.enableOverdraftCheckbox = page.locator(`#enable-overdraft`);
        this.cancelButton = page.locator(`#cancel-btn`);
        this.saveAccountButton = page.locator(`#save-account-btn`);
    }

    async verifyPageTitle(expectedTitle: string) {
        await expect(this.pageTitle).toHaveText(expectedTitle);
    }

    async verifyPageSubtitle(expectedSubtitle: string) {
        await expect(this.pageSubtitle).toHaveText(expectedSubtitle);
    }

    async enterAccountName(accountName: string) {
        await this.accountNameInput.fill(accountName);
    }

    async selectAccountType(accountType: string) {
        await this.accountTypeDropdown.selectOption(accountType);
    }
    async enterInitialBalance(balance: string) {
        await this.initialBalanceInput.fill(balance);
    }
   
    async setAccountStatus(isActive: boolean) {
        if (isActive) {
            await this.activeRadioButton.check();
        } else {
            await this.inactiveRadioButton.check();
        }
    }

    async setOverdraftEnabled(isEnabled: boolean) {
        if (isEnabled) {
            await this.enableOverdraftCheckbox.check();
        } else {
            await this.enableOverdraftCheckbox.uncheck();
        }
    }

    async clickCancel() {
        await this.cancelButton.click();
    }
    async clickSaveAccount() {
        await this.saveAccountButton.click();
    }

     async addingAccounts(accountName: string, accountType: string, initialBalance: string,accountStatus:boolean): Promise<void> {
        await this.page.getByTestId(`quick-add-account`).click();
        await this.enterAccountName(accountName);
        await this.page.locator(`#account-type-field>select`).selectOption(accountType);
        await this.enterInitialBalance(initialBalance);
        await this.setAccountStatus(accountStatus);
        await this.clickSaveAccount();

    }

}
