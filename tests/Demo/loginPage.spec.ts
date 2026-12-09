import {test,expect} from '@playwright/test'

test('Login  Pagetest',async({page})=>{
    //Launch browser and navigate to the URL
    await page.goto('https://katalon-demo-cura.herokuapp.com')
    await expect(page).toHaveTitle('CURA Healthcare Service')
    await expect (page.locator('//h1')).toHaveText('CURA Healthcare Service')

    //✅Click on te Make an Appointment button//windows key plus  dot

    await page.getByRole('link',{name:'Make Appointment'}).click();
    let locator =page.getByRole('link',{name:'Make Appointment'});
    console.log(`>>The type of the locator is ${typeof locator} And  the  value of  the  loccator is${JSON.stringify(locator)}`)

})