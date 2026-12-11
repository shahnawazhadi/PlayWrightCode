const{test,expect}=require('@playwright/test');
test('Switch Window', async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const doclink=await page.locator("div a[class='blinkingText']").first();
const [newPage]=await Promise.all([
context.waitForEvent('page'),
doclink.click(),
])
const childtxt=await newPage.locator("p.red").textContent();
console.log(childtxt);
page.bringToFront();
await page.locator("#username").fill(childtxt);
await page.locator("#username").inputValue();
});