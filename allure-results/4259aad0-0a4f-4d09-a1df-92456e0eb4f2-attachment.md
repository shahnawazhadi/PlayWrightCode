# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:3:1

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for getByLabel('First Name')

```

# Test source

```ts
  1  | 
  2  | 
  3  | exports.EcommerceRegisterPage=class EcommerceRegisterPage{
  4  |     constructor(page){
  5  |        this.page=page;
  6  |        this.register_link=page.getByRole('link',{name:'Register'}).first();
> 7  |        this.first_name=page.getByLabel('First Name').fill("shahnawaz");
     |                                                      ^ Error: locator.fill: Test ended.
  8  |        this.last_name=page.getByPlaceholder('Last Name').fill('hadi');
  9  |        this.email=page.getByPlaceholder('email@example.com').fill("shahnawazhadi75@gmail.com");
  10 |  this.mobile=page.locator("#userMobile").fill('8744928101');
  11 |  this.occupation=page.locator('.custom-select').selectOption({index:2});
  12 |  this.gender=page.locator("input[type='radio']").nth(1).click();
  13 |  this.pwd=page.getByPlaceholder('Passsword',{exact:true}).fill("8744928101Idea@");
  14 |  this.cnf_pwd=page.getByPlaceholder('Confirm Passsword').fill('8744928101Idea@');
  15 |  this.final_check=page.locator("input[type='checkbox']").check();
  16 | 
  17 |       }
  18 |     async goto(){
  19 |    await  this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  20 |       }
  21 |       async registerpage(){
  22 |     const regbutton= this.register_link
  23 |      await regbutton.click();
  24 |      await this.first_name.fill("shahnawaz");
  25 |      await this.last_name.fill("hadi");
  26 |      await this.email.fill("shahnawazhadi75@gmail.com");
  27 |      await  this.mobile.fill("8744928101");
  28 |      await this.occupation.selectOption({index:2});
  29 |      await this.gender.nth(1).click();
  30 |      await this.pwd.fill("8744928101Idea@");
  31 |      await this.cnf_pwd.fill('8744928101Idea@');
  32 |      await this.final_check.check();
  33 | 
  34 | 
  35 | 
  36 |       }
  37 | }
```