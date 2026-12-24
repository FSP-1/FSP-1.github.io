import { expect, test } from '@playwright/test'

test('language, theme, navigation and CV persist without horizontal overflow', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ingeniero de software.')
  await page.getByRole('button', { name: /Switch to English/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software Engineer.')
  await page.getByRole('button', { name: 'Change theme' }).click()

  const menu = page.getByRole('button', { name: 'Menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('navigation').getByRole('link', { name: 'Education' }).click()
  await expect(page).toHaveURL(/#formacion$/)
  await expect(page.getByRole('heading', { name: 'Education', exact: true })).toBeInViewport()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page.getByRole('heading', { name: 'Education', exact: true })).toBeInViewport()

  for (const suffix of ['EN', 'ES']) {
    const response = await request.get(`/documents/Franco-Sergio-Pereyra-CV-${suffix}.pdf`)
    expect(response.ok()).toBeTruthy()
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  }
  await expect(page.getByRole('link', { name: 'Download CV' }).first()).toHaveAttribute('href', /-EN\.pdf$/)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
})

test('filters projects, explores architecture and relates skills', async ({ page }) => {
  await page.goto('/#proyectos')
  await page.getByRole('button', { name: 'Infraestructura / DevOps' }).click()
  await page.getByRole('combobox', { name: 'Tecnología' }).selectOption('Ansible')
  await expect(page.locator('.project-card')).toHaveCount(1)
  await page.getByRole('button', { name: /Ver proyecto · Infraestructura/ }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Nagios' }).click()
  await expect(dialog.getByText('Supervisa la disponibilidad de los servidores y servicios.')).toBeVisible()
  await dialog.getByRole('button', { name: 'Cerrar' }).click()
  await expect(dialog).toBeHidden()
  await page.locator('#tecnologias').getByRole('button', { name: 'Ansible' }).click()
  await expect(page.locator('#skills-related').getByRole('link', { name: 'BCC Eurovia PITA' })).toBeVisible()
})

test('simulates CI/CD, supports terminal commands and exits the hidden modes', async ({ page }) => {
  await page.goto('/#laboratorio')
  await page.getByRole('button', { name: 'Ejecutar pipeline' }).click()
  await expect(page.getByText('Pipeline completado')).toBeVisible()
  const input = page.getByRole('textbox', { name: 'Introduce un comando' })
  for (const command of ['sudo', 'ls secrets']) {
    await input.fill(command)
    await input.press('Enter')
  }
  await expect(page.getByRole('log')).toContainText('Permiso denegado')
  await expect(page.getByRole('log')).toContainText('Has descubierto los secretos')
  await input.fill('clear')
  await input.press('Enter')
  await expect(page.getByRole('log')).not.toContainText('Permiso denegado')

  const logo = page.getByRole('button', { name: /FSP.*Volver al inicio/ })
  for (let i = 0; i < 5; i++) await logo.click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'party')
  await page.getByRole('button', { name: 'Salir del modo · Modo fiesta' }).click()
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) await page.keyboard.press(key)
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'retro')
  await page.getByRole('button', { name: 'Salir del modo · Modo retro' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', '')
})
