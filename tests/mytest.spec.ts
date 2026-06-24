import {test, expect } from "@playwright/test"

// fixture -> global variables  |  here the page is fixture , browsers is fixture 
// page is subset of browser 
// whenever we use fixture we need to wrap in curly braces 

// in single test we have only one assertion -> we can write but there is problem of hard and soft assertions 
test("verify the page title" ,  async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/") ; // open the url on page 
    let Title : String =  await page.title() ; 
    console.log(Title);
    await expect(page).toHaveTitle("Automation Testing Practice");
    console.log("Title matched");
    
});