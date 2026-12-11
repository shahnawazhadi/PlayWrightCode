# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Interviewtest.spec.js >> alert
- Location: tests\Interviewtest.spec.js:2:1

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://rahulshettyacademy.com/AutomationPractice/", waiting until "load"

```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | test('alert',async({page})=>{
> 3  | page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     |      ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  4  | page.on('dialog',async(dialog)=>{
  5  |     const msg=dialog.message();
  6  |     console.log(msg);
  7  |     dialog.accept();
  8  | })
  9  | page.locator("#alertbtn").click();
  10 | })
```