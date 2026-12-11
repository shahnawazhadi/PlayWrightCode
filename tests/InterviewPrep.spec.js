const{test,expect}=require('@playwright/test');
test('onclick',async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
page.on('dialog',async(dialog)=>{
    const msg=dialog.message();
    console.log(msg);
    dialog.dismiss();

});

await page.click("#confirmbtn");
})