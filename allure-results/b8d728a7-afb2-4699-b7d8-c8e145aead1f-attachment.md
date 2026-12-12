# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InterviewPrep.spec.js >> firts test
- Location: tests\InterviewPrep.spec.js:2:1

# Error details

```
Error: locator.allTextContents: Test ended.
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | test('firts test',async({page})=>{
  3  |     let txt;
  4  |     let constfulltext;
  5  | await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  6  | const counthead= page.locator("table[id='product'] tbody tr th");
  7  | const ltcount=await counthead.count();
  8  | for(let i=0;i<ltcount;i++){
  9  |     txt= await counthead.nth(i).allTextContents();
  10 |     console.log(txt);
  11 | }
  12 | const tbd=page.locator("table[id='product'] tbody tr");
  13 | const tbdcount=await tbd.count();
  14 | for(let i=0;i<tbdcount;i++){
> 15 |  const constfulltext= tbd.nth(i).locator("td").allTextContents();
     |                                                ^ Error: locator.allTextContents: Test ended.
  16 |  console.log(constfulltext);
  17 | }
  18 | 
  19 | })
```