class test{

    get location(){
        return "canada";
    }
    constructor(firstname,lastname){
        this.firstname=firstname;
        this.lastname=lastname;
        console.log(this.firstname);
        console.log(this.lastname);
    }
    fullname(){
        console.log(this.firstname+this.lastname)
    }
}
let abc =new test("shahnawaz","hadi");
abc.fullname();

console.log(abc.location);