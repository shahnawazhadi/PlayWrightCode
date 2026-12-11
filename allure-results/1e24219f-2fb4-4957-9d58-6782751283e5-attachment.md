# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ExternalAPI.spec.js >> first api
- Location: tests\ExternalAPI.spec.js:3:1

# Error details

```
ReferenceError: location is not defined
```

# Test source

```ts
  1 | const{request,test,expect}=require('@playwright/test');
  2 | const fs=require('fs');
  3 | test('first api',async()=>{
  4 |     const tst=JSON.parse(fs.readFileSync('./tests/APIData.json','utf-8'));
  5 |     const name=tst.name;
  6 |     console.log(name);
> 7 |     console.log(location.lat);
    |                 ^ ReferenceError: location is not defined
  8 | })
```