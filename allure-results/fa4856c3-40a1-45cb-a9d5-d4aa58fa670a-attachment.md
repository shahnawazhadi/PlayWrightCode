# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:2:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Register' }).first()

```

# Test source

```ts
  1 | const{test,expect}=require('@playwright/test')
  2 | test('Registration Page',async({page})=>{
  3 | await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  4 | const regbutton= page.getByRole('button',{name:'Register'}).first();
> 5 | await regbutton.click();
    |                 ^ Error: locator.click: Target page, context or browser has been closed
  6 | await page.getByLabel('First Name').fill("shahnawaz");
  7 | })
```