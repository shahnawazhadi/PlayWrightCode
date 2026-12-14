const{test,expect,request}=require('@playwright/test')
let acs_tok;
     let ref_tok;
test('first demo api',async({request})=>{
     
    const req=await request.post('https://dummyjson.com/auth/login',{
        headers:{
            'Content-Type': 'application/json'
        },
        data:{
             username: 'emilys',
    password: 'emilyspass',
    expiresInMins: 30,
        }
    })
    const resp=await req.json();
    console.log(resp);
    acs_tok=await resp.accessToken;
    console.log(acs_tok);
    ref_tok=await resp.refreshToken;
    console.log(ref_tok);
   
});
test('get user',async({request})=>{
    const reqcheck=await request.get("https://dummyjson.com/auth/me",{
        headers: {
    'Authorization': `Bearer ${acs_tok}`,
  }

    })
    const reqres=await reqcheck.json();
   
    console.log(reqres);
     console.log(reqres.firstName)
})
test('refresh token',async({request})=>{
    const rt=await request.post("https://dummyjson.com/auth/refresh",{
        headers: { 'Content-Type': 'application/json' },
       data: {
    refreshToken: ref_tok, // Optional, if not provided, the server will use the cookie
    expiresInMins: 30, // optional (FOR ACCESS TOKEN), defaults to 60 
  }
    })
    const rtres=await rt.json()
   console.log(rtres.accessToken);
    
})