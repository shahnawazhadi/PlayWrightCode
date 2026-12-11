const{test,expect}=require('@playwright/test');
test('table content',async({page})=>{
    let totalrec;
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     const headervalue=page.locator("table[id='product'] tbody tr th");
     const hdv=await headervalue.count();
     for(let i=0;i<hdv;i++){
       console.log(await headervalue.nth(i).allTextContents());
     }
     const tbod=page.locator("div[class='left-align'] table[id='product'] tbody tr");
     const tbodcount=await tbod.count();
     for(let i=0;i<tbodcount;i++){
    console.log(await tbod.nth(i).locator("td").allTextContents());
     }
    
})