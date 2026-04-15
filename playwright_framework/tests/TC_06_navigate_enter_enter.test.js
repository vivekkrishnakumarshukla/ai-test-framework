import test from '../testFixtures/fixture'
import { expect } from '@playwright/test'
import fs from 'fs'
import { username, password, loginButton } from '../pageobjects/loginPage'

const testData = JSON.parse(fs.readFileSync(`./data/users.json`, `utf-8`))

test.describe('Login and Verify Dashboard', () => {
    test('Login to App and Verify Dashboard', async ({ loginPage, dashboardPage }) => {
        await test.step(`Navigate to login page`, async () => {
            await loginPage.openApp()
            await loginPage.loginPageLogo()
            expect(await loginPage.getTitle()).toBe('Your App Title') // Replace with actual title
            expect(await loginPage.getUrl()).toContain('your-base-url') // Replace with actual base URL
        })

        await test.step(`Enter username`, async () => {
            await loginPage.fillUsername(testData.standard_user)
        })

        await test.step(`Enter password`, async () => {
            await loginPage.fillPassword(testData.password)
        })

        await test.step(`Click login button`, async () => {
            await loginPage.clickLoginButton()
        })
        
        await test.step(`Verify dashboard is visible`, async () => {
            await dashboardPage.verifyDashboardVisible()
            expect(await dashboardPage.getTitle()).toBe('Dashboard Title') // Replace with actual dashboard title
        })
    })
})