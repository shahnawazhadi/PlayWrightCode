
import { expect } from 'allure-playwright';
import{RegistrationLocators} from '../PageObjectModel/RegistrationLocators';
//const { RegistrationLocators } = require('./RegistrationLocators');
exports.LoginPage=class LoginPage{
    constructor(page){
        this.page=page;
        this.loginLocator=new RegistrationLocators(page);
       

    }
    async gotoApplication(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async login(){
       await this.loginLocator.Register_Email.fill("erhadi786@gmail.com");
       await this.loginLocator.Register_User_Password.fill("8744928101Idea");
       await this.loginLocator.Register_Registration_Button_click.click();
      await expect( this.loginLocator.Register_Success_Login_Success_Home_Icon).toBeVisible();
      
    }
}