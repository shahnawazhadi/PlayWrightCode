const{request,test,expect}=require('@playwright/test');
let status="OK";
let reqtests;
test('Map API',async({request})=>{

    const reqtest=await request.post("https://rahulshettyacademy.com/maps/api/place/add/json",{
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

 const resjs=await reqtest.json();
  reqtests =await reqtest.status();
  console.log(resjs);
  expect(status).toBe("OK");
  expect(reqtests).toBe(200);
  
})