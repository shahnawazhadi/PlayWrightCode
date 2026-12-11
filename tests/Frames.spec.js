const{expect,test}=require('@playwright/test');
test('frame',async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
const framepage=await page.frameLocator("#courses-iframe");
await framepage.locator("li a[href*='lifetime-access']:visible").click();

const msg=await framepage.locator(".text h2").textContent();
console.log(msg);
await page.locator("div a button").click();
})