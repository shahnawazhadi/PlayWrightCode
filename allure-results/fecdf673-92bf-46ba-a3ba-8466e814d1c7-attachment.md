# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OauthApi.spec.js >> Post Auth test
- Location: tests\OauthApi.spec.js:4:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 200
```

# Test source

```ts
  1  | const{request,expect,test}=require('@playwright/test');
  2  | let accesstoken;
  3  | let refreshToken;
  4  | test('Post Auth test',async({request})=>{
  5  |     const authlogin=await request.post("https://dummyjson.com/auth/login",{
  6  |         data: {
  7  |   "username": "emilys",
  8  |   "password": "emilyspass",
  9  |   "expiresInMins": 30
  10 | }
  11 | 
  12 |     });
> 13 |          expect(authlogin.status()).toBe(201);
     |                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  14 |     const authloginjs=await authlogin.json();
  15 |     //console.log(authloginjs);
  16 |     
  17 | 
  18 |      accesstoken=await authloginjs.accessToken;
  19 |     console.log(accesstoken);
  20 |      refreshToken =await authloginjs.refreshToken;
  21 |     console.log(refreshToken);
  22 | 
  23 | });
  24 | test('Get Auth Test',async({request})=>{
  25 | const gettok=request.get("https://dummyjson.com/auth/me",{
  26 |     headers:{
  27 |         "Authorization":`Bearer ${accesstoken}`
  28 |     }
  29 | });
  30 | await expect( gettok.status()).toBe(200);
  31 | const gettokjson=await gettok.json();
  32 | console.log(gettokjson);
  33 | })
```