# OrangeHRM Playwright POM Test Suite

This project contains automated test cases for OrangeHRM application using Playwright with the Page Object Model (POM) design pattern.

## Project Structure

```
Playwright_MCP_Project/
├── pages/                      # Page Object Models
│   ├── orangeHRMLoginPage.ts  # Login page objects and methods
│   └── orangeHRMDashboardPage.ts # Dashboard page objects and methods
├── tests/                      # Test case files
│   └── orangeHRM.spec.ts      # OrangeHRM test specifications
├── data/                       # Test data
│   └── testData.ts            # Test data and credentials
├── playwright.config.ts        # Playwright configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

## Page Object Models

### 1. **OrangeHRMLoginPage** (`pages/orangeHRMLoginPage.ts`)
Encapsulates all login page elements and interactions.

**Locators:**
- `usernameInput` - Username input field
- `passwordInput` - Password input field
- `loginButton` - Login submit button
- `errorMessage` - Error message display element
- `pageTitle` - Page title element

**Methods:**
- `navigateToLoginPage(url)` - Navigate to login page
- `login(username, password)` - Perform login action
- `getErrorMessage()` - Get error message text
- `isLoginPageDisplayed()` - Verify login page is visible
- `getPageTitle()` - Get page title text
- `isUsernameFieldVisible()` - Check username field visibility
- `isPasswordFieldVisible()` - Check password field visibility
- `isLoginButtonVisible()` - Check login button visibility

### 2. **OrangeHRMDashboardPage** (`pages/orangeHRMDashboardPage.ts`)
Encapsulates all dashboard page elements and interactions.

**Locators:**
- `dashboardTitle` - Dashboard title
- `userDropdown` - User dropdown menu
- `logoutButton` - Logout button
- `adminMenu` - Admin menu item
- `pimMenu` - PIM menu item
- `leaveMenu` - Leave menu item
- `employeeList` - Employee list option
- `searchButton` - Search button
- `employeeNameInput` - Employee name search field
- `welcomeMessage` - Welcome message

**Methods:**
- `isDashboardDisplayed()` - Verify dashboard is displayed
- `logout()` - Perform logout action
- `navigateToAdmin()` - Navigate to Admin section
- `navigateToPIM()` - Navigate to PIM section
- `navigateToLeave()` - Navigate to Leave section
- `navigateToEmployeeList()` - Navigate to Employee List
- `searchEmployee(name)` - Search for an employee
- `getUserDropdownText()` - Get user dropdown text
- `getWelcomeMessage()` - Get welcome message
- `isAdminMenuVisible()` - Check Admin menu visibility
- `isPIMMenuVisible()` - Check PIM menu visibility
- `isLeaveMenuVisible()` - Check Leave menu visibility

## Test Cases

### Login Tests (`OrangeHRM Login Tests`)
- **TC_01** - Verify Login page is displayed correctly
- **TC_02** - Verify page title on login page
- **TC_03** - Login with valid credentials
- **TC_04** - Login with invalid username
- **TC_05** - Login with invalid password
- **TC_06** - Login with empty username
- **TC_07** - Login with empty password

### Dashboard Tests (`OrangeHRM Dashboard Tests`)
- **TC_08** - Verify dashboard is displayed after successful login
- **TC_09** - Verify all main menu items are visible
- **TC_10** - Navigate to Admin menu
- **TC_11** - Navigate to PIM menu
- **TC_12** - Navigate to Leave menu
- **TC_13** - Verify logout functionality
- **TC_14** - Navigate to Employee List
- **TC_15** - Search employee by name

## Test Data

Test data is maintained in `data/testData.ts`:

```typescript
export const testData = {
  validCredentials: {
    username: 'Admin',
    password: 'admin123',
  },
  invalidCredentials: {
    username: 'InvalidUser',
    password: 'InvalidPassword',
  },
  emptyCredentials: {
    username: '',
    password: '',
  },
  baseUrl: 'https://opensource-demo.orangehrmlive.com',
  employeeSearchName: 'John Smith',
};
```

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

### Run tests for specific browser:
```bash
npm run test:chromium     # Chrome
npm run test:firefox      # Firefox
npm run test:webkit       # Safari
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests in UI mode (interactive):
```bash
npm run test:ui
```

## Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Browser Configuration

The project is configured to run tests on:
- **Chromium (Chrome)**
- **Firefox**
- **WebKit (Safari)**
- **Mobile Chrome** (Pixel 5)
- **Mobile Safari** (iPhone 12)

## Features

✅ Page Object Model design pattern
✅ Comprehensive test coverage
✅ Data-driven testing with centralized test data
✅ TypeScript support
✅ Multiple browser testing
✅ Automatic screenshots on failure
✅ Video recordings on failure
✅ HTML test reports
✅ Trace viewer for debugging

## Best Practices

1. **Locators**: Used specific locators (by name, type, text) for reliability
2. **Wait Strategies**: Integrated `waitForLoadState()` for network stability
3. **Page Navigation**: Centralized navigation logic in page objects
4. **Error Handling**: Wrapped visibility checks with try-catch for reliability
5. **Test Organization**: Grouped tests into logical describe blocks
6. **Data Management**: Separated test data from test logic

## CI/CD Integration

The project supports CI/CD with:
- Configurable parallel execution
- Automatic retries on CI
- Screenshot and video captures
- HTML reports

## Notes

- The OrangeHRM demo application is used at: https://opensource-demo.orangehrmlive.com
- Default credentials: Admin / admin123
- Tests are network-dependent and may require internet connectivity
