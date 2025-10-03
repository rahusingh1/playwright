import {test, expect, Browser, Page} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'

test('login functionality', async()=>{
    
    const browser = await firefox.launch({headless: false})
    const page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    
    const username = page.locator('#input-email');
    const password = page.locator('#input-password');
    const loginbtn = page.locator("[value='Login']");

    await username.fill('pwtest@opencart.com');
    await password.fill('playwright@123');
    await loginbtn.click();

    const title = await page.title();
    console.log('Homepage title: ' + title);

    await page.screenshot({path: 'homepage.png'});

    expect(title).toEqual('My Account');

    browser.close();

})