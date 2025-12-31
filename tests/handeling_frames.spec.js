const { test, expect } = require("@playwright/test");
test("Handling Frame", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");
  //Total number of frames in page:
  const allFrame = await page.frames();
  console.log(allFrame.length);
  //Locating frame using object (name or url of the frame):
  //var framel = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_l.html'});
  //await framel.fill("[name='mytextl']", 'Karn');
  //Locating frame using frame locator
  var framel = await page.frameLocator('frame[src="frame_1.html"]');
  await framel.locator('[name="mytext1"]').fill("Karn");
  await page.waitForTimeout(3000);
});
