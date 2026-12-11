# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TableInter.spec.js >> table content
- Location: tests\TableInter.spec.js:2:1

# Error details

```
Error: locator.count: Test ended.
```

# Test source

```ts
  1 | const{test,expect}=require('@playwright/test');
  2 | test('table content',async({page})=>{
  3 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  4 |      const headervalue=page.locator("table[id='product'] tbody tr th");
> 5 |      const hdv=headervalue.count();
    |                            ^ Error: locator.count: Test ended.
  6 |      for(let i=0;i<hdv;i++){
  7 |        console.log( headervalue.nth(i).allTextContents());
  8 |      }
  9 | })
```