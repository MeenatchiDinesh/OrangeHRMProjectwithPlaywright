import { Page, Locator, expect } from "@playwright/test";

export async function waitForTime(page: Page, timeout: number) {

    await page.waitForTimeout(timeout)

}

export async function clearDropDown(page: Page) {

    await page.locator(".oxd-select-option").filter({ hasText: "-- Select --" }).click()

}

export async function selectValueFromDropDown(page: Page, value: string) {

    await page.locator(".oxd-select-option").filter({ hasText: `${value}` }).click()

}

export async function getRandomString(length: number) {

    return Math.random().toString(36).substring(2, 1 + length)
}

export async function waitForLoading(page: Page) {

    await page.locator(".oxd-loading-spinner").first().waitFor({ state: "hidden" });
    await waitForTime(page, 3000)
}

export function getRandomNumber(max: number) {
    return Math.floor(Math.random() * (max - 1 + 1)) + 1;
}


export async function verifyTitleAndUrl(
    page:Page,
    expectedTitle:string|RegExp,
    expectedUrl:string|RegExp) {

        await expect(page).toHaveURL(expectedUrl)
        await expect(page).toHaveTitle(expectedTitle)
    
}


