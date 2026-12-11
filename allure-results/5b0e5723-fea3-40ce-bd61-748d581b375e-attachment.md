# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Interviewtest.spec.js >> Switch Window
- Location: tests\Interviewtest.spec.js:2:1

# Error details

```
ReferenceError: pageXOffset is not defined
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link "Free Access to InterviewQues/ResumeAssistance/Material" [ref=e3] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/documents-request
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - generic [ref=e5]:
    - heading [level=3] [ref=e6]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]: "Username:"
        - textbox "Username:" [active] [ref=e17]: Please email us at mentor@rahulshettyacademy.com with below template to receive response
      - generic [ref=e18]:
        - generic [ref=e19]: "Password:"
        - textbox "Password:" [ref=e20]
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]:
          - text: Admin
          - radio "Admin" [checked] [ref=e24]
        - generic [ref=e26] [cursor=pointer]:
          - text: User
          - radio "User" [ref=e27]
      - combobox [ref=e30]:
        - option "Student" [selected]
        - option "Teacher"
        - option "Consultant"
      - generic [ref=e31]:
        - generic [ref=e32]:
          - checkbox "I Agree to the terms and conditions" [ref=e34]
          - generic [ref=e35]:
            - text: I Agree to the
            - link "terms and conditions" [ref=e36] [cursor=pointer]:
              - /url: "#"
        - button "Sign In" [ref=e37] [cursor=pointer]
      - paragraph [ref=e39]:
        - text: (username is
        - generic [ref=e40]: rahulshettyacademy
        - text: and Password is
        - generic [ref=e41]: Learning@830$3mK2
        - text: )
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | test('Switch Window', async({browser})=>{
  3  | const context=await browser.newContext();
  4  | const parentPage=await context.newPage();
  5  | await parentPage.goto("https://rahulshettyacademy.com/loginpagePractise/");
  6  | const doclink=await parentPage.locator("div a[class='blinkingText']").first();
  7  | const [newPage]=await Promise.all([
  8  | context.waitForEvent('page'),
  9  | doclink.click(),
  10 | ])
  11 | const childtxt=await newPage.locator("p.red").textContent();
  12 | console.log(childtxt);
  13 | await parentPage.locator("#username").fill(childtxt);
> 14 | console.log(await pageXOffset.locator("#username").inputValue());
     |                   ^ ReferenceError: pageXOffset is not defined
  15 | });
```