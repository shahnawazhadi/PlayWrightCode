# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:3:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://rahulshettyacademy.com/client/#/auth/login", waiting until "load"

```

# Test source

```ts
  1  | 
  2  | 
  3  | exports.EcommerceRegisterPage=class EcommerceRegisterPage{
  4  |     constructor(page){
  5  |        this.page=page;
  6  |        this.register_link=page.getByRole('button',{name:'Register'}).first();
  7  |        this.first_name=page.getByLabel('First Name');
  8  |        this.last_name=page.getByPlaceholder('Last Name');
  9  |        this.email=page.getByPlaceholder('email@example.com')
  10 |  this.mobile=page.locator("#userMobile");
  11 |  this.occupation=page.locator('.custom-select');
  12 |  this.gender=page.locator("input[type='radio']");
  13 |  this.pwd=page.getByPlaceholder('Passsword',{exact:true});
  14 |  this.cnf_pwd=page.getByPlaceholder('Confirm Passsword');
  15 |  this.final_check=page.locator("input[type='checkbox']");
  16 | 
  17 |       }
  18 |     async goto(){
> 19 |    await  this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
     |                     ^ Error: page.goto: Test ended.
  20 |       }
  21 |       async registerpage(){
  22 |      const regbutton=  this.register_link;
  23 |      await regbutton.click();
  24 |       
  25 |      await this.first_name.fill("shahnawaz");
  26 |      await this.last_name.fill("hadi");
  27 |      await this.email.fill("shahnawazhadi75@gmail.com");
  28 |      await  this.mobile.fill("8744928101");
  29 |      await this.occupation.selectOption({index:2});
  30 |      await this.gender.nth(1).click();
  31 |      await this.pwd.fill("8744928101Idea@");
  32 |      await this.cnf_pwd.fill('8744928101Idea@');
  33 |      await this.final_check.check();
  34 | 
  35 | 
  36 | 
  37 |       }
  38 | }
```