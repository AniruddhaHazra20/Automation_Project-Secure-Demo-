import { Page, Locator, expect } from "@playwright/test";

export class TrasnactionsPage {
    readonly page: Page;
    readonly transactionsTab: Locator

    constructor(page: Page) {
        this.page = page
        this.transactionsTab = page.locator(`#nav-transactions`);
    }

    async gotoTransactions(): Promise<void> {
        await this.transactionsTab.click();
    }

    async verifying(): Promise<void> {
        await this.gotoTransactions();
        await expect(this.page).toHaveURL(`https://www.qaplayground.com/bank/transactions`);
        await console.log('Transaction tab accessed successfully');
    }

    async selectingAccountType(accountType:string) : Promise<void>{
        await this.page.locator(`#filter-account>svg`).click();
        await this.page.getByRole('option', { name: accountType }).click();
    }

    async selectingTransactionType(transaction : string) : Promise<void>{
        await this.page.locator(`#filter-transaction-type>svg`).click();
        await this.page.getByRole('option' , {name : transaction}).click();
    }

    async selectingFromDate(fromDate:string) : Promise<void>{
        await this.page.getByTestId(`date-from-input`).fill(fromDate);
    }
     async selectingToDate(toDate:string) : Promise<void>{
        await this.page.getByTestId(`date-to-input`).fill(toDate);
    }
    async clickApplyButton() : Promise<void>{
        await this.page.getByTestId(`apply-filters-button`).click();
    }
    async clickResetButton() : Promise<void>{
        await this.page.getByTestId(`reset-filters-button`).click();
    }
    async clickExportButton() : Promise<void>{
        await this.page.getByTestId(`export-button`).click();
    }
    async validatingNoTransactionsMessage() : Promise<void>{
        await expect(this.page.locator(`#empty-transactions-message`)).toHaveText('No transactions found'); 
    }

    async checkingTransactions(accountType : string, transactionType:string, fromDate:string, toDate : string,) : Promise<void>{
        await this.selectingAccountType(accountType);
        await this.selectingTransactionType(transactionType);
        await this.selectingFromDate(fromDate);
        await this.selectingToDate(toDate);
        await this.clickApplyButton();

    }
}
