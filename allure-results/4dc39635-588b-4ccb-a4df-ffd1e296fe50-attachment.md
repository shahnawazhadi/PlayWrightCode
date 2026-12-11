# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InterviewPrep.spec.js >> test
- Location: tests\InterviewPrep.spec.js:2:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'message')
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for locator('#confirmbtn')
    - locator resolved to <input type="submit" id="confirmbtn" value="Confirm" class="btn-style" onclick="displayConfirm()"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test')
  2  | test('test',async({page})=>{
  3  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  4  |    
  5  |     await page.on('dialog',async({dialog})=>{
  6  | const msg=await dialog.message();
  7  | console.log(msg);
  8  | await dialog.accept();
  9  | 
  10 |     })
> 11 |      await page.locator("#confirmbtn").click();
     |                                        ^ Error: locator.click: Test ended.
  12 | })
```