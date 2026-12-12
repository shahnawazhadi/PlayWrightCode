# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InterviewPrep.spec.js >> firts test
- Location: tests\InterviewPrep.spec.js:2:1

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('table[id=\'product\'] tbody tr').nth(1).locator('td') resolved to 3 elements:
    1) <td>Rahul Shetty</td> aka getByRole('cell', { name: 'Rahul Shetty' }).first()
    2) <td>Selenium Webdriver with Java Basics + Advanced + …</td> aka getByRole('cell', { name: 'Selenium Webdriver with Java' })
    3) <td>30</td> aka getByRole('cell', { name: '30' }).first()

Call log:
  - waiting for locator('table[id=\'product\'] tbody tr').nth(1).locator('td')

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
> 15 |  constfulltext= tbd.nth(i).locator("td").textContent();
     |                                          ^ Error: locator.textContent: Error: strict mode violation: locator('table[id=\'product\'] tbody tr').nth(1).locator('td') resolved to 3 elements:
  16 |  console.log(constfulltext);
  17 | }
  18 | 
  19 | })
```