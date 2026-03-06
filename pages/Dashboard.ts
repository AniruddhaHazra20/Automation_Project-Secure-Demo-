import { Page, Locator, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

export class DashboardPage {
  readonly page: Page;
  readonly dashboardHeader: Locator;
  readonly balanceCard: Locator;
  readonly transferTable: Locator;
  readonly newPaymentBtn: Locator;
  readonly logoutBtn: Locator;
  readonly activeAccounts: Locator;
  readonly transactionsCount: Locator;


  constructor(page: Page) {
    this.page = page;
    this.dashboardHeader = page.locator('#nav-dashboard');
    this.balanceCard = page.locator(`#total-balance`);
    this.activeAccounts = page.locator(`#accounts-count`);
    this.transactionsCount = page.locator(`#transactions-count`);
    this.transferTable = page.locator('#recent-transactions-table ');
    this.newPaymentBtn = page.locator('#new-transaction-link');
    this.logoutBtn = page.locator('#logout-btn');
  }

  async isLoaded(): Promise<void> {
    await expect(this.page).toHaveURL('https://www.qaplayground.com/bank/dashboard');
    await console.log(`Dashboard opened successfully`);
  }

  async getInitialBalance(): Promise<void> {
    const balance = await this.balanceCard.textContent()
    await console.log('Initial balance :', balance);
  }

  async getInitialActiveAccounts(): Promise<void> {
    const activeAccounts = await this.activeAccounts.textContent();
    await console.log('Inital no of active accounts :', activeAccounts);
  }

  async getInitialTotalTransactions(): Promise<void> {
    const totalTransactions = await this.transactionsCount.textContent();
    await console.log('Inital no of transactions :', totalTransactions);
  }

  async viewAllAccountsVisibilityCheck(): Promise<void> {
    await this.page.locator(`#view-accounts-link`).isVisible();
    await console.log(`The "View All Accounts" button is visible`);
  }
  
  async logout(): Promise<void> {
    await this.page.once('dialog', async dialog => {
      await console.log(dialog.message());
      await this.page.waitForTimeout(2000);
      await dialog.accept();
    })
    await this.logoutBtn.click();
  }
}
