const{test,expect}=require('@playwright/test');
test('select',async({page})=>{
 await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
 //await page.locator("#dropdown-class-example").selectOption("Option1");
await page.locator("#dropdown-class-example").selectOption({index:2});
})
test.only('radio',async({page})=>{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  const ch= page.locator(".radioButton").nth(2);
  await ch.check();
 await expect(ch).toBeChecked();
   
})
test.only('checkbox',async({page})=>{
  await  page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const cha=page.locator("div[id='checkbox-example'] input").nth(2);
   await cha.check();
   await cha.isChecked();
})