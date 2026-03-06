import { test, expect } from '@playwright/test';
import { BankLoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/Dashboard';
import { AddAccount } from '../pages/AddAccount';
import { NewTransaction } from '../pages/NewTransaction';
import { TrasnactionsPage } from '../pages/TransactionsPage';

test.describe.serial('Bank Dashboard Automation', () => {
  let loginPage: BankLoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new BankLoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.goto();
    await loginPage.login('admin', 'admin123');
  });

  test('Valid login and dashboard overview', async ({ page }) => {
    await loginPage.goto();
    await dashboardPage.isLoaded();
    await dashboardPage.getInitialBalance();
    await dashboardPage.getInitialActiveAccounts();
    await dashboardPage.getInitialTotalTransactions();
    await dashboardPage.viewAllAccountsVisibilityCheck();
    await dashboardPage.logout();
  });

  test('Entire workflow', async ({ page }) => {
    test.setTimeout(60 * 1000);
    const newTransactions = new NewTransaction(page);
    const transactions = new TrasnactionsPage(page);
    const addAccount = new AddAccount(page);
    await addAccount.addingAccounts('First Account', 'Savings Account', '6000', true);
    await newTransactions.performTransaction('Deposit', 'First Account', '500');
    await transactions.gotoTransactions();
    await transactions.checkingTransactions('First Account', 'Withdrawal', '2025-03-16', '2026-03-01')
    await dashboardPage.logout();
    // await transactionNew.selectingAccountType('First Account');
    // await transactionNew.selectingTransactionType('Deposit');
    // await transactionNew.selectingFromDate('2026-03-10');
    // await transactionNew.selectingToDate('2026-03-02');
    // await transactionNew.clickApplyButton();
    // await transactionNew.validatingNoTransactionsMessage();
    // await transactionNew.clickExportButton();
  });

  // test.only('Transactions page validations', async ({ page }) => {
  // const transaction = new TrasnactionsPage(page);
  // transaction.verifying();
  // });
  // test('Initial State Validation' , async({page})=>{
  //   dashboardPage.initialBalance();
  // });
});  