const{test,expect}=require('@playwright/test');
test('firts test',async({page})=>{
    let txt;
    let constfulltext;
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
const counthead= page.locator("table[id='product'] tbody tr th");
const ltcount=await counthead.count();
for(let i=0;i<ltcount;i++){
    txt= await counthead.nth(i).allTextContents();
    console.log(txt);
}
const tbd=page.locator(".left-align table[id='product'] tbody tr");
const tbdcount=await tbd.count();
for(let i=0;i<tbdcount;i++){
 console.log(await tbd.nth(i).locator("td").allTextContents());
 
}

})