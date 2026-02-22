import { Page, Locator } from '@playwright/test';

export class OrangeHRMDashboardPage {
  readonly page: Page;
  readonly dashboardTitle: Locator;
  readonly userDropdown: Locator;
  readonly logoutButton: Locator;
  readonly adminMenu: Locator;
  readonly pimMenu: Locator;
  readonly leaveMenu: Locator;
  readonly employeeList: Locator;
  readonly searchButton: Locator;
  readonly employeeNameInput: Locator;
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardTitle = page.locator('h6:has-text("Dashboard")');
    this.userDropdown = page.locator('p.oxd-userdropdown-name');
    this.logoutButton = page.locator('a:has-text("Logout")');
    this.adminMenu = page.locator('a span:has-text("Admin")');
    this.pimMenu = page.locator('a span:has-text("PIM")');
    this.leaveMenu = page.locator('a span:has-text("Leave")');
    this.employeeList = page.locator('a span:has-text("Employee List")');
    this.searchButton = page.locator('button[type="submit"]');
    this.employeeNameInput = page.locator('input[placeholder="Type employee name"]');
    this.welcomeMessage = page.locator('h6');
  }

  async isDashboardDisplayed(): Promise<boolean> {
    try {
      return await this.page.locator('.oxd-topbar, .orangehrm-navbar').isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutButton.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1000);
  }

  async navigateToAdmin() {
    await this.adminMenu.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1500);
  }

  async navigateToPIM() {
    await this.pimMenu.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1500);
  }

  async navigateToLeave() {
    await this.leaveMenu.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1500);
  }

  async navigateToEmployeeList() {
    await this.pimMenu.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(2000);
    try {
      await this.employeeList.click({ timeout: 5000 });
    } catch {
      // Try alternate selector
      await this.page.locator('text=Employee List').click();
    }
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1500);
  }

  async searchEmployee(employeeName: string) {
    await this.employeeNameInput.fill(employeeName);
    await this.searchButton.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1500);
  }

  async getUserDropdownText(): Promise<string | null> {
    return await this.userDropdown.textContent();
  }

  async getWelcomeMessage(): Promise<string | null> {
    return await this.welcomeMessage.first().textContent();
  }

  async isAdminMenuVisible(): Promise<boolean> {
    return await this.adminMenu.isVisible();
  }

  async isPIMMenuVisible(): Promise<boolean> {
    return await this.pimMenu.isVisible();
  }

  async isLeaveMenuVisible(): Promise<boolean> {
    return await this.leaveMenu.isVisible();
  }
}
