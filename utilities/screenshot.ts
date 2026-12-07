import { Page, TestInfo } from "@playwright/test";
import fs from "fs"
import path from "path";

export async function takeScreenshot(
    page: Page,
    testInfo: TestInfo
) {

    let screenshotFolder = "screenshots"

    if (!fs.existsSync(screenshotFolder)) {
        fs.mkdirSync(screenshotFolder)
    }

    let fileName = `${testInfo.title.replace(/ /g, "-")}.png`     //Replaces all the spaces with "-" ,/ / regular expression is used to avoid replacement of only the first occurance of space

    await page.screenshot(
        {
            path: path.join(screenshotFolder, fileName),
            fullPage: true
        })

        


} 