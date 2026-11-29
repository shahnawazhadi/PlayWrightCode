# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OauthApi.spec.js >> Auth test
- Location: tests\OauthApi.spec.js:2:1

# Error details

```
TypeError: authloginjs.status is not a function
```

# Test source

```ts
  1  | const{request,expect,test}=require('@playwright/test');
  2  | test('Auth test',async({request})=>{
  3  |     const authlogin=await request.post("https://dummyjson.com/auth/login",{
  4  |         data: {
  5  |   "username": "emilys",
  6  |   "password": "emilyspass",
  7  |   "expiresInMins": 30
  8  | }
  9  | 
  10 |     });
  11 |     const authloginjs=await authlogin.json();
  12 |     //console.log(authloginjs);
  13 |     
> 14 |      expect(authloginjs.status()).toBe(200);
     |                         ^ TypeError: authloginjs.status is not a function
  15 |     const accesstoken=await authloginjs.accessToken;
  16 |     console.log(accesstoken);
  17 |     const refreshToken =await authloginjs.refreshToken;
  18 |     console.log(refreshToken);
  19 | 
  20 | });
```