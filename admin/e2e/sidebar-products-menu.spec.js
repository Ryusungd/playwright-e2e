import { test, expect } from '@playwright/test'

test.describe('상품관리 메뉴', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/app/dashboard')
  })

  test('사이드바에 상품 관리 메뉴가 존재해야 한다', async ({ page }) => {
    const productsMenu = page.getByTestId('nav-상품 관리')
    await expect(productsMenu).toBeVisible()
    await expect(productsMenu).toContainText('상품 관리')
  })

  test('상품 관리 메뉴 클릭 시 상품 관리 페이지로 이동해야 한다', async ({ page }) => {
    const productsMenu = page.getByTestId('nav-상품 관리')
    await productsMenu.click()
    await expect(page).toHaveURL('/app/products')
  })

  test('상품 관리 메뉴는 링크 요소여야 한다', async ({ page }) => {
    const productsMenu = page.getByTestId('nav-상품 관리')
    await expect(productsMenu).toHaveAttribute('href', '/app/products')
  })
})
