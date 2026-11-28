const{test,expect}=require('@playwright/test')
test('map api',async({request})=>{
    let statuss='OK';
const req= await request.post('https://rahulshettyacademy.com/maps/api/place/add/json',{
params:{
    key:'qaclick123'
},
data:{
    "location": {
    "lat": -38.383494,
    "lng": 33.427362
  },
  "accuracy": 50,
"name": "Frontline house",
  "phone_number": "(+91) 983 893 3937",
  "address": "29, side layout, cohen 09",
  "types": [
    "shoe park",
    "shop"
  ],
  "website": "http://google.com",
  "language": "French-IN"
}
    

});
const abc=await req.json();
const stat=await abc.status;
 expect(stat).toBe(statuss);
const actualStatusCode = req.status();
  expect(actualStatusCode).toBe(200);
console.log(abc);

})