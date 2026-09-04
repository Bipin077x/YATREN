const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const results = [];
  function logResult(button, pageName, expected, current, status) {
    results.push({ button, page: pageName, expected, current, status });
    console.log('[' + status + '] ' + pageName + ' -> ' + button + ': ' + current);
  }
  try {
    console.log('Testing Home Page...');
    await page.goto('http://localhost:5173/');
    
    // Check Top Nav
    let myTrips = await page.\("//button[contains(text(), 'My Trips')]");
    if (myTrips.length > 0) {
      await myTrips[0].click();
      await page.waitForTimeout(1000);
      if (page.url().includes('my-trips')) logResult('My Trips', 'Home', 'Open trips page', 'Opened trips page', 'PASS');
      else logResult('My Trips', 'Home', 'Open trips page', 'Nothing happened', 'FAIL');
    } else logResult('My Trips', 'Home', 'Open trips page', 'Button missing', 'FAIL');

    await page.goto('http://localhost:5173/');
    let saved = await page.\("//button[contains(text(), 'Saved')]");
    if (saved.length > 0) {
      await saved[0].click();
      await page.waitForTimeout(1000);
      if (page.url().includes('saved') || page.url().includes('favorites')) logResult('Saved', 'Home', 'Open saved page', 'Opened saved page', 'PASS');
      else logResult('Saved', 'Home', 'Open saved page', 'Nothing happened', 'FAIL');
    } else logResult('Saved', 'Home', 'Open saved page', 'Button missing', 'FAIL');

    // Test explore map card
    await page.goto('http://localhost:5173/');
    let exploreMap = await page.\("//h3[contains(text(), 'Explore Map')]/..");
    if (exploreMap.length > 0) {
      await exploreMap[0].click();
      await page.waitForTimeout(1000);
      if (page.url().includes('explore')) logResult('Explore Map Card', 'Home', 'Go to explore', 'Success', 'PASS');
      else logResult('Explore Map Card', 'Home', 'Go to explore', 'Failed', 'FAIL');
    }
  } catch (e) {
    console.error(e);
  } finally {
    await browser.close();
  }
})();
