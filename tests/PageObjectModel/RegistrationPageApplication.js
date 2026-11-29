import { expect } from "allure-playwright";
import {RegistrationLocators} from "../PageObjectModel/RegistrationLocators";

exports.RegistrationPageApplication=class RegistrationPageApplication{
    
    constructor (page){
        this.page=page;
        this.locator=new RegistrationLocators(page);
      
       
    }
    async goto(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
    async registration(){
       await this.locator.Register_Link.click();
       await this.locator.Register_Name.fill("shahnawaz");
       await this.locator.Register_Last_Name.fill("hadi");
       await this.locator.Register_Email.fill("erhadi786@gmail.com");
       await this.locator.Register_MObile_Number.fill("8744928101");
       await this.locator.Register_Select_Option.selectOption({index:1});
       await this.locator.Register_Radio_Select.nth(1).check();
       await this.locator.Register_User_Password.fill('8744928101Idea');
       await this.locator.Register_Confirm_Password.fill('8744928101Idea');
       await this.locator.Register_Checkbox.check();
       await this.locator.Register_Registration_Button_click.click();
      const succ= await this.locator.Register_Success_Message.textContent();
      await expect(succ).toContain('Account Created Successfully');



    }

}