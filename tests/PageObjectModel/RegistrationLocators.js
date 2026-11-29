exports.RegistrationLocators=class RegistrationLocators{
    constructor(page){
        
         this.Register_Link=page.getByRole('link',{name:'Register',exact:true});
        this.Register_Name=page.getByPlaceholder('First Name');
        this.Register_Last_Name=page.getByLabel('Last Name');
        this.Register_Email=page.getByPlaceholder('email@example.com');
        this.Register_MObile_Number=page.getByPlaceholder('enter your number');
        this.Register_Select_Option=page.locator('.custom-select');
        this.Register_Radio_Select=page.getByRole('radio');
        this.Register_User_Password=page.locator('#userPassword');
        this.Register_Confirm_Password=page.getByPlaceholder('Confirm Passsword');
        this.Register_Checkbox=page.locator('input[type="checkbox"]');
        this.Register_Registration_Button_click=page.locator('#login');
        this.Register_Success_Message=page.locator('h1.headcolor');
        this.Register_Success_Login_Success_Home_Icon=page.locator('.fa-home');
    }
};