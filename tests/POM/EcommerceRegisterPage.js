

exports.EcommerceRegisterPage=class EcommerceRegisterPage{
    constructor(page){
       this.page=page;
       this.register_link=page.getByRole('link',{name:'Register'}).first();
       this.first_name=page.getByLabel('First Name');
       this.last_name=page.getByPlaceholder('Last Name');
       this.email=page.getByPlaceholder('email@example.com')
 this.mobile=page.locator("#userMobile");
 this.occupation=page.locator('.custom-select');
 this.gender=page.locator("input[type='radio']");
 this.pwd=page.getByPlaceholder('Passsword',{exact:true});
 this.cnf_pwd=page.getByPlaceholder('Confirm Passsword');
 this.final_check=page.locator("input[type='checkbox']");

      }
    async goto(){
   await  this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
      }
      async registerpage(){
     const regbutton=  this.register_link;
     await regbutton.click();
      
     await this.first_name.fill("shahnawaz");
     await this.last_name.fill("hadi");
     await this.email.fill("shahnawazhadi75@gmail.com");
     await  this.mobile.fill("8744928101");
     await this.occupation.selectOption({index:2});
     await this.gender.nth(1).click();
     await this.pwd.fill("8744928101Idea@");
     await this.cnf_pwd.fill('8744928101Idea@');
     await this.final_check.check();



      }
}