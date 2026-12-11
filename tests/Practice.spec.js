const{test,expect}=require('@playwright/test');
test('file download',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
const [download]=await Promise.all([
    await page.waitForEvent('download'),
    await page.locator('#downloadButton').click(),
])
await download.saveAs("C:/Users/shahnawazh/Desktop/downloadtest.xlsx");

})