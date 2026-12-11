const{test,expect}=require('@playwright/test');
test('select',async({page})=>{
await page.goto("");
await page.locator().selectOption({index:2});

})