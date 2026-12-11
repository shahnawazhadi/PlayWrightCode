const{test,expect}=require('@playwright/test');
test('alert confirmation',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.on('dialog',async(dialog)=>{
        const msg=await dialog.message();
        console.log(msg);
        await dialog.dismiss();
        

    })
    await page.locator('#confirmbtn').click();

})