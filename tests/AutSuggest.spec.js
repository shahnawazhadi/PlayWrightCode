const {test,expect}=require('@playwright/test');
test('autoSuggestion',async({page})=>{
    let ind;
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
 await page.locator("#autocomplete").fill("ind");
 await page.waitForSelector("ul[id='ui-id-1'] li div");
  const loc=page.locator("ul[id='ui-id-1'] li div");
  const covalue=await loc.count();
  for(let i=0;i<covalue;i++){
    ind=loc.nth(1);
  }
  await ind.click();

})