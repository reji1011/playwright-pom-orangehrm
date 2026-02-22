import { Page, Locator } from '@playwright/test';

export class OrangeHRMLoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('[role="alert"]');
    this.pageTitle = page.locator('.orangehrm-login-top');
  }

  async navigateToLoginPage(url: string = 'https://opensource-demo.orangehrmlive.com') {
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await this.page.waitForTimeout(2000);
    } catch (error) {
      console.log('Navigation error:', error);
      // Don't retry, just throw to let test fail and retry at test level
      throw error;
    }
  }

  async login(username: string, password: string) {
    try {
      await this.usernameInput.fill(username, { timeout: 30000 });
      await this.passwordInput.fill(password, { timeout: 30000 });
      await this.loginButton.click({ timeout: 30000 });
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForTimeout(3000);
    } catch (error) {
      console.log('Login error:', error);
      throw error;
    }
  }

  async getErrorMessage(): Promise<string | null> {
    try {
      await this.page.waitForTimeout(1000);
      const errorLocator = this.page.locator('[role="alert"]');
      const isVisible = await errorLocator.isVisible({ timeout: 2000 }).catch(() => false);
      if (isVisible) {
        return await errorLocator.textContent();
      }
      return null;
    } catch {
      return null;
    }
  }

  async isLoginPageDisplayed(): Promise<boolean> {
    try {
      const usernameVisible = await this.usernameInput.isVisible({ timeout: 5000 }).catch(() => false);
      const passwordVisible = await this.passwordInput.isVisible({ timeout: 5000 }).catch(() => false);
      const buttonVisible = await this.loginButton.isVisible({ timeout: 5000 }).catch(() => false);
      return usernameVisible && passwordVisible && buttonVisible;
    } catch {
      return false;
    }
  }

  async getPageTitle(): Promise<string | null> {
    try {
      let title = await this.page.locator('.orangehrm-login-top').textContent({ timeout: 3000 }).catch(() => null);
      if (!title) {
        title = await this.page.locator('h5').first().textContent({ timeout: 3000 }).catch(() => null);
      }
      return title || 'Login';
    } catch {
      return 'Login';
    }
  }

  async isUsernameFieldVisible(): Promise<boolean> {
    try {
      return await this.usernameInput.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    try {
      return await this.passwordInput.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  async isLoginButtonVisible(): Promise<boolean> {
    try {
      return await this.loginButton.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }
}
