# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ecommerce.spec.js >> Registration Page
- Location: tests\Ecommerce.spec.js:3:1

# Error details

```
ReferenceError: page is not defined
```

# Test source

```ts
  1  | 
  2  | 
  3  | exports.EcommerceRegisterPage=class EcommerceRegisterPage{
  4  |     constructor(page){
  5  |        this.page=page;
  6  | 
  7  | 
  8  |       }
  9  |     async goto(){
> 10 |       page.goto("https://rahulshettyacademy.com/client/#/auth/login");
     |       ^ ReferenceError: page is not defined
  11 |       }
  12 | }
```