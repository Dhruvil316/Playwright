import {test, expect } from "@playwright/test"

// fixture -> global variables  |  here the page is fixture , browsers is fixture 
// page is subset of browser 
// whenever we use fixture we need to wrap in curly braces 

test("verify the page title" ,  async ({page}) => {

    page.goto("https://testautomationpractice.blogspot.com/") ; // open the url on page 
    let Title : String =  await page.title() ; 
    console.log(Title);
    let flag = expect(page).toHaveTitle("Automation Testing Practice") ; // boolean 
    
});