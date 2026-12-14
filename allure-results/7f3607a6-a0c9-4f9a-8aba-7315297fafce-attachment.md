# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RandomApi.spec.js >> first demo api
- Location: tests\RandomApi.spec.js:2:1

# Error details

```
TypeError: resp.accessToken is not a function
```

# Test source

```ts
  1  | const{test,expect,request}=require('@playwright/test')
  2  | test('first demo api',async({request})=>{
  3  |      let acs_tok;
  4  |      let ref_tok;
  5  |     const req=await request.post('https://dummyjson.com/auth/login',{
  6  |         headers:{
  7  |             'Content-Type': 'application/json'
  8  |         },
  9  |         data:{
  10 |              username: 'emilys',
  11 |     password: 'emilyspass',
  12 |     expiresInMins: 30,
  13 |         }
  14 |     })
  15 |     const resp=await req.json();
  16 |     console.log(resp);
> 17 |     acs_tok=await resp.accessToken();
     |                        ^ TypeError: resp.accessToken is not a function
  18 |     console.log(acs_tok);
  19 |     ref_tok=await resp.refreshToken();
  20 |     console.log(ref_tok);
  21 |    
  22 | });
```