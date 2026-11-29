const{request,expect,test}=require('@playwright/test');
let accesstoken;
let refreshToken;
let singleid;
test('Post Auth test',async({request})=>{
    const authlogin=await request.post("https://dummyjson.com/auth/login",{
        data: {
  "username": "emilys",
  "password": "emilyspass",
  "expiresInMins": 30
}

    });
         expect(authlogin.status()).toBe(200);
    const authloginjs=await authlogin.json();
    //console.log(authloginjs);
    

     accesstoken=await authloginjs.accessToken;
    console.log(accesstoken);
     refreshToken =await authloginjs.refreshToken;
    console.log(refreshToken);

});
test('Get Auth Test',async({request})=>{
const gettok=await request.get("https://dummyjson.com/auth/me",{
    headers:{
        "Authorization":`Bearer ${accesstoken}`
    }
});
 expect(gettok.status()).toBe(200);
const gettokjson=await gettok.json();
console.log(gettokjson);
})
test('Refresh Token',async({request})=>{
    const refr=await request.post("https://dummyjson.com/auth/refresh",{
   headers:{
    'Content-Type': 'application/json'
   },
   data:{
    'refreshToken':refreshToken,
     'expiresInMins': 30
   }
    });
    const refjson=await refr.json();
    console.log(refjson);

})
test('get product id',async({request})=>{
const getproductId=await request.get("https://dummyjson.com/products");
const prodid=await getproductId.json();
 singleid=prodid.products[0].id
console.log(singleid);
});
test('get product based on id',async({request})=>{
   const single= await request.get("https://dummyjson.com/products/"+singleid);
   const singleproduct= await single.json();
   console.log(singleproduct);
})