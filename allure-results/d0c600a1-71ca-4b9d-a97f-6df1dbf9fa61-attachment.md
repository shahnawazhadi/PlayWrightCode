# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InterviewPrep.spec.js >> firts test
- Location: tests\InterviewPrep.spec.js:2:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://rahulshettyacademy.com/AutomationPractice/", waiting until "load"

```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | test('firts test',async({page})=>{
  3  |     let txt;
> 4  | page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     |      ^ Error: page.goto: Test ended.
  5  | const counthead= page.locator("table[id='product'] tbody tr th");
  6  | const ltcount=counthead.count();
  7  | for(let i=0;i<ltcount;i++){
  8  |     txt=counthead.nth(i).allTextContents();
  9  |     console.log(txt);
  10 | }
  11 | })
```