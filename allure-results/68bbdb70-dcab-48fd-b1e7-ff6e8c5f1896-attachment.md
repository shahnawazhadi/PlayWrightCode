# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:2:1

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[type=\'radio\']').nth(2)

```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test')
  2  | test('Registration Page',async({page})=>{
  3  | await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  4  | const regbutton= page.getByRole('link',{name:'Register'}).first();
  5  | await regbutton.click();
  6  | await page.getByLabel('First Name').fill("shahnawaz");
  7  | await page.getByPlaceholder('Last Name').fill('hadi');
  8  | await page.getByPlaceholder('email@example.com').fill("shahnawazhadi75@gmail.com");
  9  | await page.locator("#userMobile").fill('8744928101');
  10 | await page.locator('.custom-select').selectOption({index:2});
> 11 | await page.locator("input[type='radio']").nth(1).click();
     |                                                  ^ Error: locator.check: Target page, context or browser has been closed
  12 | await page.getByPlaceholder('Passsword').fill("8744928101Idea@");
  13 | await page.getByPlaceholder('Confirm Passsword').fill('8744928101Idea@');
  14 | await page.locator("input[type='checkbox']").check();
  15 | })
```