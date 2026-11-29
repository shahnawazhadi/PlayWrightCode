# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ApplicationTest.spec.js >> Application Registration
- Location: tests\ApplicationTest.spec.js:4:1

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Account Created Successfullyy"
Received string:    "Account Created Successfully"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic: Ecom
        - generic [ref=e9]:
          - link " dummywebsite@rahulshettyacademy.com" [ref=e11] [cursor=pointer]:
            - /url: emailto:dummywebsite@rahulshettyacademy.com
            - generic [ref=e12]: 
            - text: dummywebsite@rahulshettyacademy.com
          - generic [ref=e13]:
            - link "" [ref=e14] [cursor=pointer]:
              - /url: "#"
            - link "" [ref=e16] [cursor=pointer]:
              - /url: "#"
            - link "" [ref=e18] [cursor=pointer]:
              - /url: "#"
            - link "" [ref=e20] [cursor=pointer]:
              - /url: "#"
    - generic [ref=e22]:
      - generic [ref=e23]:
        - heading "We Make Your Shopping Simple" [level=3]
        - heading [level=1] [ref=e24]:
          - text: Practice Website for
          - emphasis [ref=e25]: Rahul Shetty Academy
          - text: Students
        - link "Register" [ref=e26] [cursor=pointer]:
          - /url: "#/auth/register"
      - generic [ref=e29]:
        - heading "Account Created Successfully" [level=1] [ref=e30]
        - button "Login" [ref=e31] [cursor=pointer]
    - generic [ref=e32]:
      - heading "Why People Choose Us?" [level=1] [ref=e35]
      - generic [ref=e36]:
        - generic [ref=e37]:
          - generic [ref=e38]: 
          - generic [ref=e40]:
            - heading "3546540" [level=1]
            - paragraph [ref=e41]: Successfull Orders
        - generic [ref=e42]:
          - generic [ref=e43]: 
          - generic [ref=e45]:
            - heading "37653" [level=1]
            - paragraph [ref=e46]: Customers
        - generic [ref=e47]:
          - generic [ref=e48]: 
          - generic [ref=e50]:
            - heading "3243" [level=1]
            - paragraph [ref=e51]: Sellers
      - generic [ref=e52]:
        - generic [ref=e53]:
          - generic [ref=e54]: 
          - generic [ref=e56]:
            - heading "4500+" [level=1]
            - paragraph [ref=e57]: Daily Orders
        - generic [ref=e58]:
          - generic [ref=e59]: 
          - generic [ref=e61]:
            - heading "500+" [level=1]
            - paragraph [ref=e62]: Daily New Customer Joining
  - generic "Registered Successfully" [ref=e64]
```

# Test source

```ts
  1  | import { expect } from "allure-playwright";
  2  | import {RegistrationLocators} from "../PageObjectModel/RegistrationLocators";
  3  | exports.RegistrationPageApplication=class RegistrationPageApplication{
  4  |     
  5  |     constructor (page){
  6  |         this.page=page;
  7  |         this.locator=new RegistrationLocators(page);
  8  |       
  9  |        
  10 |     }
  11 |     async goto(){
  12 |         await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
  13 |     }
  14 |     async registration(){
  15 |        await this.locator.Register_Link.click();
  16 |        await this.locator.Register_Name.fill("shahnawaz");
  17 |        await this.locator.Register_Last_Name.fill("hadi");
  18 |        await this.locator.Register_Email.fill("erhadi788@gmail.com");
  19 |        await this.locator.Register_MObile_Number.fill("8744928101");
  20 |        await this.locator.Register_Select_Option.selectOption({index:1});
  21 |        await this.locator.Register_Radio_Select.nth(1).check();
  22 |        await this.locator.Register_User_Password.fill('8744928101Idea');
  23 |        await this.locator.Register_Confirm_Password.fill('8744928101Idea');
  24 |        await this.locator.Register_Checkbox.check();
  25 |        await this.locator.Register_Registration_Button_click.click();
  26 |       const succ= await this.locator.Register_Success_Message.textContent();
> 27 |       await expect(succ).toContain('Account Created Successfullyy');
     |                          ^ Error: expect(received).toContain(expected) // indexOf
  28 | 
  29 | 
  30 | 
  31 |     }
  32 | 
  33 | }
```