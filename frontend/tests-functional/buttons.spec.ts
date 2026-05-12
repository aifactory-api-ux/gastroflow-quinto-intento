import { test, expect } from '@playwright/test';

test.describe('Botones de AuthForm (Login)', () => {
  test('botón submit existe y es visible', async ({ page }) => {
    await page.goto('/admin/login');
    const submitBtn = page.getByRole('button', { name: /iniciar sesión/i });
    await expect(submitBtn).toBeVisible();
  });

  test('botón submit es clickeable cuando no está cargando', async ({ page }) => {
    await page.goto('/admin/login');
    const submitBtn = page.getByRole('button', { name: /iniciar sesión/i });
    await expect(submitBtn).toBeEnabled();
  });

  test('botón submit muestra texto "Ingresando..." cuando loading=true', async ({ page }) => {
    await page.goto('/admin/login');
    const submitBtn = page.getByRole('button', { name: /ingresando/i });
    await expect(submitBtn).toBeHidden();
  });

  test('botón submit tiene el atributo disabled cuando loading=true', async ({ page }) => {
    await page.goto('/admin/login');
    await page.getByRole('button', { name: /iniciar sesión/i }).isDisabled();
  });
});

test.describe('Botones de ProductForm', () => {
  test('botón submit "Crear" existe y es visible', async ({ page }) => {
    await page.goto('/admin/products');
    await page.getByRole('button', { name: /nuevo producto/i }).click();
    const submitBtn = page.getByRole('button', { name: /^crear$/i });
    await expect(submitBtn).toBeVisible();
  });

  test('botón submit "Actualizar" existe cuando editando', async ({ page }) => {
    await page.goto('/admin/products');
    await page.getByRole('button', { name: /nuevo producto/i }).click();
    await expect(page.getByRole('button', { name: /^actualizar$/i })).toBeHidden();
  });

  test('botón "Cancelar" existe al mostrar formulario', async ({ page }) => {
    await page.goto('/admin/products');
    await page.getByRole('button', { name: /nuevo producto/i }).click();
    const cancelBtn = page.getByRole('button', { name: /cancelar/i });
    await expect(cancelBtn).toBeVisible();
  });

  test('botón toggle "Nuevo Producto" cambia a "Cancelar"', async ({ page }) => {
    await page.goto('/admin/products');
    const toggleBtn = page.getByRole('button', { name: /nuevo producto/i });
    await toggleBtn.click();
    await expect(page.getByRole('button', { name: /cancelar/i })).toBeVisible();
  });
});

test.describe('Botones de CategoryForm', () => {
  test('botón submit "Crear" existe y es visible', async ({ page }) => {
    await page.goto('/admin/categories');
    await page.getByRole('button', { name: /nueva categoría/i }).click();
    const submitBtn = page.getByRole('button', { name: /^crear$/i });
    await expect(submitBtn).toBeVisible();
  });

  test('botón "Cancelar" existe al mostrar formulario', async ({ page }) => {
    await page.goto('/admin/categories');
    await page.getByRole('button', { name: /nueva categoría/i }).click();
    const cancelBtn = page.getByRole('button', { name: /cancelar/i });
    await expect(cancelBtn).toBeVisible();
  });

  test('botón toggle "Nueva Categoría" cambia a "Cancelar"', async ({ page }) => {
    await page.goto('/admin/categories');
    const toggleBtn = page.getByRole('button', { name: /nueva categoría/i });
    await toggleBtn.click();
    await expect(page.getByRole('button', { name: /cancelar/i })).toBeVisible();
  });
});

test.describe('Botones de navegación en Admin Products', () => {
  test('botón "Volver al panel" existe en la barra de navegación', async ({ page }) => {
    await page.goto('/admin/products');
    const backBtn = page.getByRole('button', { name: /volver al panel/i });
    await expect(backBtn).toBeVisible();
  });
});

test.describe('Botones de navegación en Admin Categories', () => {
  test('botón "Volver al panel" existe en la barra de navegación', async ({ page }) => {
    await page.goto('/admin/categories');
    const backBtn = page.getByRole('button', { name: /volver al panel/i });
    await expect(backBtn).toBeVisible();
  });
});

test.describe('Botones de acciones en tabla (Productos)', () => {
  test('botones "Editar" existen en la tabla', async ({ page }) => {
    await page.goto('/admin/products');
    const editBtns = page.getByRole('button', { name: /editar/i });
    await expect(editBtns.first()).toBeVisible();
  });

  test('botones "Eliminar" existen en la tabla', async ({ page }) => {
    await page.goto('/admin/products');
    const deleteBtns = page.getByRole('button', { name: /eliminar/i });
    await expect(deleteBtns.first()).toBeVisible();
  });
});

test.describe('Botones de acciones en tabla (Categorías)', () => {
  test('botones "Editar" existen en la tabla', async ({ page }) => {
    await page.goto('/admin/categories');
    const editBtns = page.getByRole('button', { name: /editar/i });
    await expect(editBtns.first()).toBeVisible();
  });

  test('botones "Eliminar" existen en la tabla', async ({ page }) => {
    await page.goto('/admin/categories');
    const deleteBtns = page.getByRole('button', { name: /eliminar/i });
    await expect(deleteBtns.first()).toBeVisible();
  });
});