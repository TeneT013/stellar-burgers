import { expect, test, type Page } from '@playwright/test';

const bun = 'Лунная булка';
const filling = 'Марсианская котлета';

async function assembleBurger(page: Page): Promise<void> {
  for (const name of [bun, filling]) {
    await page
      .getByRole('listitem')
      .filter({ has: page.getByRole('link').filter({ hasText: name }) })
      .getByRole('button', { name: 'Добавить' })
      .click();
  }
}

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.routeFromHAR('tests/ingredients.har', { url: '**/api/ingredients' });
  });

  test('добавляет обе половины булки и начинку', async ({ page }) => {
    await page.goto('/');
    const constructor = page
      .locator('section')
      .filter({ has: page.getByRole('button', { name: 'Оформить заказ' }) });
    await assembleBurger(page);
    await expect(constructor.getByText(bun + ' (верх)')).toBeVisible();
    await expect(constructor.getByText(bun + ' (низ)')).toBeVisible();
    await expect(constructor.getByText(filling, { exact: true })).toBeVisible();
  });

  for (const target of ['крестик', 'оверлей']) {
    test(
      'открывает детали ингредиента и закрывает по клику на ' + target,
      async ({ page }) => {
        await page.goto('/');
        await page.getByRole('link').filter({ hasText: filling }).click();
        const modal = page.locator('#modals');
        await expect(
          modal.getByRole('heading', { name: 'Детали ингредиента' })
        ).toBeVisible();
        await expect(modal.getByText(filling)).toBeVisible();
        if (target === 'крестик') {
          await modal.getByRole('button', { name: 'Закрыть' }).click();
        } else {
          await modal
            .locator('[class*="modal-overlay__overlay"]')
            .click({ position: { x: 10, y: 10 } });
        }
        await expect(modal).toBeEmpty();
        await expect(page).toHaveURL('/');
      }
    );
  }

  test('оформляет заказ, очищает конструктор и закрывает окно заказа', async ({
    page,
    context,
    baseURL,
  }) => {
    await context.addCookies([
      { name: 'accessToken', value: 'Bearer%20test-access', url: baseURL! },
    ]);
    await page.addInitScript(() => localStorage.setItem('refreshToken', 'test-refresh'));
    await page.route('**/api/auth/user', (route) =>
      route.fulfill({
        json: {
          success: true,
          user: { name: 'Тестовый пользователь', email: 'test@example.com' },
        },
      })
    );
    await page.route('**/api/orders', (route) =>
      route.fulfill({
        json: { success: true, name: 'Лунный бургер', order: { number: 54321 } },
      })
    );
    await page.goto('/');
    await expect(page.getByText('Тестовый пользователь')).toBeVisible();
    await assembleBurger(page);
    const submit = page.getByRole('button', { name: 'Оформить заказ' });
    const request = page.waitForRequest('**/api/orders');
    await submit.click();
    const order = await request;
    expect(order.method()).toBe('POST');
    expect(order.postDataJSON()).toEqual({ ingredients: ['bun', 'main', 'bun'] });
    const modal = page.locator('#modals');
    await expect(modal.getByRole('heading', { name: '54321' })).toBeVisible();
    await expect(page.getByText('Выберите булки')).toHaveCount(2);
    await expect(page.getByText('Выберите начинку')).toBeVisible();
    await expect(submit).toBeDisabled();
    await modal.getByRole('button', { name: 'Закрыть' }).click();
    await expect(modal).toBeEmpty();
  });
});
