import { test, expect } from '@playwright/test'

test('recipe list shows demo recipes', async ({ page }) => {
  await page.goto('/recipes')
  await expect(page.getByRole('link', { name: /Pancakes/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Spaghetti Aglio e Olio/ })).toBeVisible()
})

test('search filters the recipe list', async ({ page }) => {
  await page.goto('/recipes')
  await page.getByPlaceholder('Suche').fill('pasta')
  await expect(page.getByRole('link', { name: /Spaghetti Aglio e Olio/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Pancakes/ })).toBeHidden()
})
