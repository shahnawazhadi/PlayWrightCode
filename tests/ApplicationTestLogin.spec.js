
const{test,expect}=require('@playwright/test');
import{LoginPage} from './PageObjectModel/LoginPage';
test('Login API',async({page})=>{

const logintest=new LoginPage(page);
await logintest.gotoApplication();
await logintest.login();


});