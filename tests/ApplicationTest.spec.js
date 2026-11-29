const{test,expect}=require('@playwright/test');
import {RegistrationPageApplication} from './PageObjectModel/RegistrationPageApplication';

test('Application Registration',async({page})=>{
const registerpage=new RegistrationPageApplication(page);
await registerpage.goto();
await registerpage.registration();


// await page.goto("https://rahulshettyacademy.com/client/#/auth/login");c
// await page.getByRole('link',{name:'Register',exact:true}).click();
// await page.getByPlaceholder('First Name').fill("shahnawaz");
// await page.getByLabel('Last Name').fill("hadi");
// await page.getByPlaceholder('email@example.com').fill("erhadi786@gmail.com");
// await page.getByPlaceholder('enter your number').fill('8744928101');
// await page.locator('.custom-select').selectOption({index:1});
// await page.getByRole('radio').nth(1).check();
// await page.locator('#userPassword').fill('8744928101');
// await page.getByPlaceholder('Confirm Passsword').fill('8744928101');
// await page.locator('input[type="checkbox"]').check();
// await page.locator('#login').click();
})