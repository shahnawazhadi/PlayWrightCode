const{request,test,expect}=require('@playwright/test');
const fs=require('fs');
test('first api',async()=>{
    const tst=JSON.parse(fs.readFileSync('./tests/APIData.json','utf-8'));
    const name=tst.name;
    console.log(name);
    console.log(tst.location.lat);
})