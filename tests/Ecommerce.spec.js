import { EcommerceRegisterPage } from './POM/EcommerceRegisterPage';
const{test,expect}=require('@playwright/test')
test('Registration Page',async({page})=>{
    const rppage=new EcommerceRegisterPage(page);
   await  rppage.goto();
await rppage.registerpage();

//await page.locator("input[id='login']").click();
})