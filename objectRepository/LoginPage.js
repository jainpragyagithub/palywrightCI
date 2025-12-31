class LoginPage {
  constructor(pagel) {
    this.page = pagel;
    this.usernameLocator = "#login1";
    this.passwordLocator = "#password";
    this.submitLocator = '[name="proceed"]';
  }
  async navigateToApp() {
    await this.page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
  }
  async enterUsername() {
    await this.page.waitForSelector(this.usernameLocator, { timeout: 6000 });
    await this.page.locator(this.usernameLocator).fill("satishgangwani19");
  }
  async enterpassword() {
    await this.page.locator(this.passwordLocator).fill("sati1234");
  }
  async clickButton() {
    await this.page.locator(this.submitLocator).click();
  }
}
module.exports = { LoginPage };
