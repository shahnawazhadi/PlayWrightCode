# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Select.spec.js >> checkbox
- Location: tests\Select.spec.js:7:6

# Error details

```
Test timeout of 40000ms exceeded.
```

```
Error: expect(locator).toBeChecked() failed

Locator:  locator('.radioButton').nth(2)
Expected: checked
Received: unchecked

Call log:
  - Expect "toBeChecked" locator('.radioButton').nth(2) with timeout 40000ms
  - waiting for locator('.radioButton').nth(2)
    75 × locator resolved to <input type="radio" value="radio3" name="radioButton" class="radioButton"/>
       - unexpected value "unchecked"
  - Test timeout of 40000ms exceeded.

```

```yaml
- radio
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | test('select',async({page})=>{
  3  |  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  4  |  //await page.locator("#dropdown-class-example").selectOption("Option1");
  5  | await page.locator("#dropdown-class-example").selectOption({index:2});
  6  | })
  7  | test.only('checkbox',async({page})=>{
  8  |    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
> 9  |   await expect( page.locator(".radioButton").nth(2)).toBeChecked();
     |                                                      ^ Error: expect(locator).toBeChecked() failed
  10 |    
  11 | })
```