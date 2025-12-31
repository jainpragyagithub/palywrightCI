class SignUpPage {
  constructor(page) {
    this.page = page;

    // Text fields
    this.locatorFullName = '[placeholder="Enter your full name"]';
    this.locatorRediffID = '[placeholder="Enter Rediffmail ID"]';
    this.locatorPassword = '[placeholder="Enter password"]';
    this.locatorReTypePwd = '[placeholder="Retype password"]';

    // Date of Birth dropdowns
    this.locatorDay = '[class="day"]';
    this.locatorMonth = '[class="middle month"]';
    this.locatorYear = '[class="year"]';

    // Gender
    this.locatorFemaleGender = '[value="f"]';

    // Location
    this.locatorCountry = '[id="country"]';
    this.locatorCity = '//select[starts-with(@name, "city")]';

    // Contact details
    this.locatorRecoveryID = '[placeholder="Enter recovery email"]';
    this.locatorMbNo = '[id="mobno"]';
  }
  async launchApplication(url) {
    await this.page.goto(url);
  }

  async enterFullName(fullName) {
    await this.page.locator(this.locatorFullName).fill(fullName);
  }

  async enterRediffID(rediffID) {
    await this.page.locator(this.locatorRediffID).fill(rediffID);
  }

  async enterPassword(password) {
    await this.page.locator(this.locatorPassword).fill(password);
  }

  async enterReTypePassword(retypePassword) {
    await this.page.locator(this.locatorReTypePwd).fill(retypePassword);
  }
  async selectDay(day) {
    await this.page.locator(this.locatorDay).selectOption(day);
  }

  async selectMonth(month) {
    await this.page.locator(this.locatorMonth).selectOption(month);
  }

  async selectYear(year) {
    await this.page.locator(this.locatorYear).selectOption(year);
  }

  async selectFemaleRadioButton() {
    await this.page.locator(this.locatorFemaleGender).check();
  }

  async selectCountry(countryName) {
    await this.page.locator(this.locatorCountry).selectOption(countryName);
  }

  async selectCity(city) {
    await this.page.locator(this.locatorCity).selectOption(city);
  }

  async enterRecoveryEmail(recoveryMailId) {
    await this.page.locator(this.locatorRecoveryID).fill(recoveryMailId);
  }

  async enterMbNo(MbNo) {
    await this.page.locator(this.locatorMbNo).fill(MbNo);
  }
}

module.exports = { SignUpPage };
