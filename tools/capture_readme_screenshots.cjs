const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch({headless:true});
    const page = await browser.newPage({viewport:{width:1300,height:950}});
    await page.goto(process.env.REDMINE_SCREENSHOT_URL + '/login');
    await page.locator('#username').fill(process.env.REDMINE_SCREENSHOT_USERNAME);
    await page.locator('#password').fill(process.env.REDMINE_SCREENSHOT_PASSWORD);
    await Promise.all([page.waitForNavigation(), page.locator('input[name="login"]').click()]);
    await page.goto(process.env.REDMINE_SCREENSHOT_URL + '/admin/backups');
    await page.locator('.backup-settings').waitFor();
    await page.evaluate(() => {
        document.querySelectorAll('input[type="text"],input[type="password"],input[type="number"],textarea').forEach(input => {input.value='';input.setAttribute('value','');});
        document.querySelectorAll('.backup-hint').forEach(element => element.remove());
        document.querySelectorAll('.backup-settings select').forEach(select => { if(select.multiple) Array.from(select.options).forEach(option=>option.remove()); });
    });
    const fields=page.locator('.backup-settings > fieldset');
    await fields.nth(0).screenshot({path:'documentation/images/schedule-local-storage.png'});
    await fields.nth(1).screenshot({path:'documentation/images/primary-destination.png'});
    await fields.last().screenshot({path:'documentation/images/notifications.png'});
    await browser.close();
})();
