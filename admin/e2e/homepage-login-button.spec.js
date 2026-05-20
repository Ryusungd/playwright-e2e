import { test, expect } from '@playwright/test'

test.describe('홈페이지 로그인 버튼', () => {
  test('홈페이지에 로그인 버튼이 존재해야 한다', async ({ page }) => {
    await page.goto('/')

    const loginButton = page.getByTestId('login-button')
    await expect(loginButton).toBeVisible()
    await expect(loginButton).toHaveText('로그인')
  })

  test('로그인 버튼이 클릭 가능해야 한다', async ({ page }) => {
    await page.goto('/')

    const loginButton = page.getByTestId('login-button')
    await expect(loginButton).toBeEnabled()
  })

  test('로그인 버튼은 submit 타입이어야 한다', async ({ page }) => {
    await page.goto('/')

    const loginButton = page.getByTestId('login-button')
    await expect(loginButton).toHaveAttribute('type', 'submit')
  })
})
