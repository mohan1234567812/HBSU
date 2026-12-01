

import {test,expected} from '@playwright/test';
import {login} from '../Js basics/login.spec'

test('Dashboard Page', async ({page}) =>{

// await page.goto("https://wagonslearning.greythr.com/uas/portal/auth/login?login_challenge=RwmrWIYXYT2BZb8Nj-2snIhH1UCgkwFl7I7A-onZsElkJ0iNI5ru6kd8-sGwmzlk_vYLdQoYZzEAmlXsmJ1so_Zw3CFpF2wTKSi4FdyHw-v11xdk-uS7sumSrd9bGsve6djffNbfImJtrjqwqp7VivnS0OY2YyJMFmdxidYXLZcsmcdQu0aEFY83TiG1-bWaTcJ5pdwyXyQry2u7UFe1TPlCn5gRjgHKsL-UAHL_Rg9DDQhQWzCRztLWlyt3MU3Ac7wo2XcyUMeILmI0qpxm8c7-sSeQTDXSybNCpNfH26IJCHmakKeX-qCCOvZRm2ju4dI38x_BqFxMfk8kD-D1iI_dke6SECFIvg7ZtTG066JrLJIsKF490MB6SPHmc0lYdQtAw4rlZHejdQWdNIsL_balQzqSM-VRpKKWfDa9coMBkNGK5uBpGJggqgCnFWc6w89ObjrEvj0ZbOZqh165iy1ep0o51w7md6L_1ZfosLQd43oHorcSlT5www7qwHBv9J40cRGb_xlhwEgbxK5UXaAGbtu259JzeLcNrw6Eh6jad1jUuyWg9O-uNb2JPa_7fV9KWexFHMCwNJi7y-Q0IP6KCsF72MiWEjJ-uP58nMb3NmrRUgbAPAUGbvu9oH3pFX8FqwYzpkor4MUcTdQZ0yWuISHDhLtHZMHnHE1wGfgaj8XvY3bJ_36jLauC_FySJ0sI8pQ5dQ65yzB2AFRg7DhE0uegXx9wb49niX0-EP_P8xGWmGt2dAfqiA4r-sYpQ9n5Ce6UMRBW4JpAjjMjeIs7Cw5qy5xS4ece6ITnFfFG-5hQwuJM0oP1H95_dDZj-izajKJOmqhM_cjIBUCUUH7UpQ2id_TmwkAxG7HW7JADT7H1z8R0a4iKEDgIknzXpFuTOvJ_v3vAqtuXp_Eudu-Ib5lxV4IFv7dd0khY2CR2iRXGpeRnwUfMIAogvwiFRRkdCoLGiz8R5U6KzM6HS4JsNDa88sp5-2sEUKYclqOzI5h1fXrn9N8h9fQQI4lhcdCx-tWU2rzWCJka4irhjeYw-ZzZKiH88gjAyo2doQX53GL-g4WanLcBMwAxs825UyaBPiRGq362DWncfYbH6yT6w6uGGCEj-X2eFhFeAcjvnS_tpxUQ42WDb4jZ_F6VuHT3DD75HVqaemYNVM_99dPhu11zAadikubSvSGLQNeCxWp_ikzb9Dv9egqWBtyYDiaFRpv_gwAxsWPvxdA-5v0s8KiXB0f6vd5d_NNSWRXbLdVGZUSUvdLEsTe4_EoeIrdLy2ZNVYvUDdl3qFg2xFJLpXVl06X0kvHF4sOQcVYDCT-mpffml9dgJnvIfdmHqta0zxH_xWEhuK8pkCxSZaQwsJfWfVS8timwuyN70GuttHxlXLolY5IU_GNUEEDFdC006o6MrbMXHXMXamcguqAf450DPcqvYQ%3D%3D");


// await page.locator("#username").fill("WLE1310");

// await page.locator("#password").fill("MynameisAscii@8698");

// await page.locator("button[type='submit']").click();
// await page.waitForSelector("button[type='button']");

// //await page.waitForTimeout(3000);
// await page.locator("button[type='button']").click();

await login(page);
page.screenshot({path:'dashbaord.png',fullpage:true});

page.waitForLoadState(2000);

await page.locator("button[class='h-10 md:h-12 px-4 bg-primary-pink hover:bg-primary-pink/80 text-white rounded-md flex items-center gap-2 transition-colors whitespace-nowrap']").click();


})