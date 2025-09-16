const {test,expect}=require("@playwright/test");
var userid;

test("Get Users",async({request})=>{
const response=await request.get("https://reqres.in/api/users?page=2")
console.log(await response.json())
expect(response.status()).toBe(200);
});


test("create user",async({request})=>{
const response=await request.post("https://reqres.in/api/users",
              {
                data: { "name":"kumar","job":"trainer" },
                 headers:{ "Accept":"application/json",
                    "x-api-key": "reqres-free-v1"
                   // Authorization: `Bearer ${process.env.API_TOKEN}`  
                 }
                });
                console.log(await response.json())
                expect(response.status()).toBe(201)
                
                var res=await response.json()
                userid=res.id
});




test("update user",async({request})=>{
    const response=await request.put("https://reqres.in/api/users/"+userid,
        {
        data: 
        { 
            "name":"Kumar",
            "job":"engineer"
        },
        headers:
        {
            "Accept":"application/json",
             "x-api-key": "reqres-free-v1"
        },
        
        });
        console.log(await response.json())
        expect(response.status()).toBe(200)


});


test
("delete users", async({request})=>{
    const response=await request.delete("https://reqres.in/api/users/"+userid,{
        headers: {
            Accept: "application/json",
            "x-api-key": "reqres-free-v1"
        }
});
    expect(response.status()).toBe(204)

});
