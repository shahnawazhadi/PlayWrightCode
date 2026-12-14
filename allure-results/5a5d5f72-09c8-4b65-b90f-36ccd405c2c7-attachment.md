# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:2:1

# Error details

```
Error: locator.fill: Error: strict mode violation: getByPlaceholder('Passsword') resolved to 2 elements:
    1) <input type="password" id="userPassword" _ngcontent-gis-c32="" placeholder="Passsword" formcontrolname="userPassword" class="form-control ng-untouched ng-pristine ng-invalid"/> aka getByRole('textbox', { name: 'Passsword' })
    2) <input type="password" id="confirmPassword" _ngcontent-gis-c32="" placeholder="Confirm Passsword" formcontrolname="confirmPassword" class="form-control ng-untouched ng-pristine ng-invalid"/> aka getByRole('textbox', { name: 'Confirm Password' })

Call log:
  - waiting for getByPlaceholder('Passsword')

```

# Page snapshot

```yaml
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
      - heading "Register" [level=1] [ref=e30]
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e34]:
            - generic [ref=e35]: First Name
            - textbox "First Name" [ref=e36]: shahnawaz
          - generic [ref=e38]:
            - generic [ref=e39]: Last Name
            - textbox "Last Name" [ref=e40]: hadi
        - generic [ref=e41]:
          - generic [ref=e42]:
            - generic [ref=e43]: Email
            - textbox "email@example.com" [ref=e44]: shahnawazhadi75@gmail.com
          - generic [ref=e45]:
            - generic [ref=e46]: Phone Number
            - textbox "enter your number" [ref=e47]: "8744928101"
        - generic [ref=e48]:
          - generic [ref=e49]:
            - generic [ref=e50]: Occupation
            - combobox [ref=e51]:
              - option "Choose your occupation" [disabled]
              - option "Doctor"
              - option "Student" [selected]
              - option "Engineer"
              - option "Scientist"
          - generic [ref=e52]:
            - generic [ref=e53]: Gender
            - generic [ref=e54]:
              - radio "Male" [ref=e55]
              - text: Male
            - generic [ref=e56]:
              - radio "Female" [checked] [active] [ref=e57]
              - text: Female
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]: Password
            - textbox "Passsword" [ref=e61]
          - generic [ref=e62]:
            - generic [ref=e63]: Confirm Password
            - textbox "Confirm Password" [ref=e64]:
              - /placeholder: Confirm Passsword
        - generic [ref=e65]:
          - checkbox [ref=e67]
          - generic [ref=e68]: I am 18 year or Older
        - button "Register" [ref=e69] [cursor=pointer]
      - paragraph [ref=e70] [cursor=pointer]: Already have an account? Login here
  - generic [ref=e71]:
    - heading "Why People Choose Us?" [level=1] [ref=e74]
    - generic [ref=e75]:
      - generic [ref=e76]:
        - generic [ref=e77]: 
        - generic [ref=e79]:
          - heading "3546540" [level=1]
          - paragraph [ref=e80]: Successfull Orders
      - generic [ref=e81]:
        - generic [ref=e82]: 
        - generic [ref=e84]:
          - heading "37653" [level=1]
          - paragraph [ref=e85]: Customers
      - generic [ref=e86]:
        - generic [ref=e87]: 
        - generic [ref=e89]:
          - heading "3243" [level=1]
          - paragraph [ref=e90]: Sellers
    - generic [ref=e91]:
      - generic [ref=e92]:
        - generic [ref=e93]: 
        - generic [ref=e95]:
          - heading "4500+" [level=1]
          - paragraph [ref=e96]: Daily Orders
      - generic [ref=e97]:
        - generic [ref=e98]: 
        - generic [ref=e100]:
          - heading "500+" [level=1]
          - paragraph [ref=e101]: Daily New Customer Joining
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
  11 | await page.locator("input[type='radio']").nth(1).click();
> 12 | await page.getByPlaceholder('Passsword').fill("8744928101Idea@");
     |                                          ^ Error: locator.fill: Error: strict mode violation: getByPlaceholder('Passsword') resolved to 2 elements:
  13 | await page.getByPlaceholder('Confirm Passsword').fill('8744928101Idea@');
  14 | await page.locator("input[type='checkbox']").check();
  15 | })
```