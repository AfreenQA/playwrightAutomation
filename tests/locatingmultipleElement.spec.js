//const{test,expect}=require ('@playwright/test')
import {test,expect} from  '@playwright/test'
test("locate multiple elements",async({page})=>
{
    await page.goto('https://www.demoblaze.com/index.html')
    // const links=await page.$$('a')
    // for(const link of links){
    //     const linktext=await link.textContent()
    //     console.log("link content is"+linktext)
    // }
       await page.waitForSelector("xpath=//div[@id='tbodyid']//div//h4//a");
        //const product=await page.$$("//div[@id='tbodyid']//div//h4//a");
        const products = await page.$$("xpath=//div[@id='tbodyid']//div//h4//a");

        for(let product of products) {
          let prodName = await product.textContent();
          console.log("Product Name: " + prodName);
        }
        //   const products = page.locator("//div[@id='tbodyid']//div//h4//a");
        //   const count = await products.count();
          
        //   for (let i = 0; i < count; i++) {
        //     const prodName = await products.nth(i).textContent();
        //     console.log("Product Name: " + prodName);
        //   }
          
        
        

    });
