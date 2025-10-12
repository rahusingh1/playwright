import {test, expect, Browser, Page} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'

test('login test', async()=>{
    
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

    await page.screenshot({path: 'screenshots/homepage.png'});

    expect(title).toEqual('My Account');

    browser.close();

})

test("Register test", async()=>{
    const browser = chromium.launch({headless: false, channel: 'chrome'});
    const page = (await browser).newPage();

    (await page).goto('https://naveenautomationlabs.com/opencart/index.php');

    const myAcc = (await page).locator("//a[@title='My Account']");
    const register = (await page).locator("//a[text()='Register']");
    const fname = (await page).locator("#input-firstname");
    const lname = (await page).locator("#input-lastname");
    const Email = (await page).locator("#input-email");
    const phone = (await page).locator("#input-telephone");
    const pass = (await page).locator("#input-password");
    const Cpass = (await page).locator("#input-confirm");
    const checkbox = (await page).locator("//input[@name='agree']");
    const contiBtn = (await page).locator("[value='Continue']");
    const heading = (await page).locator("//div[@id='content']/h1");

    await myAcc.click();
    await register.click();
    await fname.fill("Ram");
    await lname.fill("Kumar");
    await Email.fill("ram6@kumar.in");
    await phone.fill("7868686832");
    await pass.fill("90807060");
    await Cpass.fill("90807060");
    await checkbox.check();
    await contiBtn.click();


    const headText = heading.innerText();
    console.log("Page Heading : "+ headText);

    (await page).screenshot({path: "screenshots/register.png"});

    expect(headText).toEqual('Your Account Has Been Created!');

    (await browser).close();

})

test('browser Context test', async()=>{
    const browser = await firefox.launch({headless: false});

    const browserContext1 = await browser.newContext();
    const page1 = browserContext1.newPage();

    const browserContext2 = await browser.newContext();
    const page2 = browserContext2.newPage();

    // browserContext1
    (await page1).goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const username1 = (await page1).locator('#input-email');
    const password1 = (await page1).locator('#input-password');
    const loginbtn1 = (await page1).locator("[value='Login']");

    await username1.fill('pwtest@opencart.com');
    await password1.fill('playwright@123');
    await loginbtn1.click();

    // browserContext2
    (await page2).goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const username2 = (await page2).locator('#input-email');
    const password2 = (await page2).locator('#input-password');
    const loginbtn2 = (await page2).locator("[value='Login']");

    await username2.fill('ram6@kumar.in');
    await password2.fill('90807060');
    await loginbtn2.click();


    // script to hold the page from closing
    // await new Promise(()=>{});

    // close the browser Contexts
    await browserContext1.close();
    await browserContext2.close();

    // close the browser
    await browser.close();

})