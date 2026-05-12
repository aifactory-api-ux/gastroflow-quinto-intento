# Coverage Report — GastroFlow

Fecha: 2026-05-12  |  Stack: Python/FastAPI + TypeScript/React  |  Directorio: backend/ + frontend/

## 1. Resumen Ejecutivo

| Métrica | Valor |
|---------|-------|
| Estado | ACEPTABLE |
| Cobertura total Backend | 80% |
| Cobertura total Frontend | N/A (sin coverage provider) |
| Tests ejecutados Backend | 16 |
| Tests pasados Backend | 16 |
| Tests fallidos Backend | 0 |
| Tests ejecutados Frontend | 13 |
| Tests passed Frontend | 13 |
| Tests fallidos Frontend | 0 |

**Evaluación General:** El backend de GastroFlow presenta una cobertura del 80% con 16 tests funcionales cubriendo los endpoints de menu, categorías y productos. El frontend cuenta con 13 tests unitarios para componentes React, todos pasando exitosamente.

## 2. KPIs Principales

### Backend (Python/FastAPI)

| Indicador | Valor | Umbral | Estado |
|-----------|-------|--------|--------|
| Cobertura Statements | 80% | >=90% | WARN |
| Cobertura Branches | N/A | >=80% | - |
| Cobertura Functions | N/A | >=90% | - |
| Cobertura Lines | 80% | >=90% | WARN |
| Tests Totales | 16 | - | - |
| Tests Pasados | 16 | - | - |
| Tests Fallidos | 0 | 0 | OK |

### Frontend (TypeScript/React)

| Indicador | Valor | Umbral | Estado |
|-----------|-------|--------|--------|
| Tests Totales | 13 | - | - |
| Tests Pasados | 13 | - | - |
| Tests Fallidos | 0 | 0 | OK |

## 3. Cobertura por Tipo de Métrica (Backend)

**Statements:** Evaluación de la cobertura de instrucciones ejecutables
- Cobertura: 80%
- Total: 550 | Cubiertos: 441 | Sin cubrir: 109

**Lines:** Evaluación de la cobertura de líneas de código
- Cobertura: 80%
- Total: 550 | Cubiertos: 441 | Sin cubrir: 109

**Functions:** Evaluación de la cobertura de funciones/métodos
- Cobertura: N/A (reporte detallado no disponible)

**Branches:** Evaluación de la cobertura de ramificación lógica
- Cobertura: N/A (reporte detallado no disponible)

## 4. Cobertura por Archivo (Backend)

| Archivo | %Stmts | %Branch | %Funcs | %Lines | Estado |
|---------|--------|---------|--------|--------|--------|
| api/__init__.py | 100.00 | - | - | 100.00 | OK |
| api/auth.py | 56.00 | - | - | 56.00 | FAIL |
| api/categories.py | 100.00 | - | - | 100.00 | OK |
| api/images.py | 36.00 | - | - | 36.00 | FAIL |
| api/menu.py | 100.00 | - | - | 100.00 | OK |
| api/products.py | 100.00 | - | - | 100.00 | OK |
| db/__init__.py | 100.00 | - | - | 100.00 | OK |
| db/crud.py | 86.00 | - | - | 86.00 | WARN |
| db/models.py | 100.00 | - | - | 100.00 | OK |
| db/session.py | 46.00 | - | - | 46.00 | FAIL |
| main.py | 71.00 | - | - | 71.00 | WARN |
| models/__init__.py | 100.00 | - | - | 100.00 | OK |
| models/auth.py | 100.00 | - | - | 100.00 | OK |
| models/menu.py | 100.00 | - | - | 100.00 | OK |
| shared/__init__.py | 100.00 | - | - | 100.00 | OK |
| shared/config.py | 100.00 | - | - | 100.00 | OK |
| shared/utils.py | 25.00 | - | - | 25.00 | FAIL |
| storage/__init__.py | 100.00 | - | - | 100.00 | OK |
| storage/minio_client.py | 29.00 | - | - | 29.00 | FAIL |

**Análisis:** Los archivos con menor cobertura son `shared/utils.py` (25%), `storage/minio_client.py` (29%), y `api/images.py` (36%). Estos archivos contienen funcionalidad de autenticación, almacenamiento S3/MinIO y manipulación de imágenes que no están siendo probados.

## 5. Tests Fallidos

No hay tests fallidos en esta ejecución.

| Test | Módulo | Error | Prioridad |
|------|--------|-------|-----------|
| - | - | No hay tests fallidos | - |

## 6. Líneas Sin Cubrir (Backend)

| Archivo | Líneas sin cubrir |
|---------|-------------------|
| api/auth.py | 18-26 (login endpoint completo) |
| api/images.py | 10-29, 32-46 (upload/delete image) |
| db/session.py | 13-24 (session management) |
| main.py | 17-27 (lifespan), 47-49 |
| shared/utils.py | 8-44 (password hashing, token creation/verification) |
| storage/minio_client.py | 10-90 (minio client operations) |

**Impacto:** Las líneas sin cubrir incluyen funcionalidad crítica de seguridad (autenticación, tokens JWT), operaciones de almacenamiento de imágenes (MinIO), y manejo de sesiones de base de datos. La ausencia de tests en `shared/utils.py` y `api/auth.py` representa un riesgo de seguridad.

## 7. Recomendaciones

1. **Prioridad ALTA:** Agregar tests para `api/auth.py` incluyendo login exitoso, credenciales inválidas, y edge cases de autenticación.
2. **Prioridad ALTA:** Implementar tests para `shared/utils.py` cubriendo password hashing, verificación, y creación/verificación de tokens.
3. **Prioridad MEDIA:** Agregar tests para `api/images.py` mockeando el cliente MinIO para probar upload y delete de imágenes.
4. **Prioridad MEDIA:** Mejorar cobertura de `storage/minio_client.py` con mocks de la API de MinIO.
5. **Prioridad BAJA:** Instalar `@vitest/coverage-v8` en frontend para obtener métricas de coverage.

## 8. Análisis QA

### Fortalezas
- 100% de cobertura en endpoints de categorías y productos (`api/categories.py`, `api/products.py`)
- Tests bien estructurados con casos de happy path y edge cases (404 not found)
- El frontend tiene tests unitarios completos para los 4 componentes principales
- Uso correcto de fixtures para setup/teardown de base de datos en tests

### Debilidades
- No hay tests para el módulo de autenticación (auth.py)
- Funcionalidad deMinIO/S3 no está probada
- Dependencias externas (MinIO, PostgreSQL) no tienen mocks
- Falta coverage reporting en frontend

### Propuesta de Mejora
- Implementar una capa de mocks para MinIO y otras dependencias externas
- Agregar tests de integración para el flujo completo de autenticación
- Configurar coverage reporting en frontend con `@vitest/coverage-v8`
- Crear tests de stress para validar rendimiento bajo carga

## 9. Metadata del Proyecto

### Backend

| Campo | Valor |
|-------|-------|
| Proyecto | GastroFlow Backend |
| Directorio | backend/ |
| Framework | FastAPI |
| Lenguaje | Python 3.11 |
| Fecha ejecución | 2026-05-12 17:24:22 |
| Duración | 3.54s |
| Coverage threshold | >=90% |

### Frontend

| Campo | Valor |
|-------|-------|
| Proyecto | GastroFlow Frontend |
| Directorio | frontend/ |
| Framework | Next.js/React |
| Lenguaje | TypeScript |
| Fecha ejecución | 2026-05-12 17:24:26 |
| Duración | 12.63s |
| Coverage threshold | N/A |

## 10. Output Completo

### Backend Test Output

```
============================= test session starts ==============================
platform linux -- Python 3.11.15, pytest-8.3.2, pluggy-1.6.0
cachedir: .pytest_cache
plugins: cov-7.1.0, benchmark-4.0.0, asyncio-0.24.0, langsmith-0.7.37, anyio-4.13.0
asyncio: mode=Mode.STRICT
collecting ... collected 16 items

tests/test_api.py::TestMenuEndpoints::test_get_empty_menu PASSED         [  6%]
tests/test_api.py::TestMenuEndpoints::test_get_menu_with_data PASSED     [ 12%]
tests/test_api.py::TestCategoryEndpoints::test_create_category PASSED    [ 18%]
tests/test_api.py::TestCategoryEndpoints::test_create_category_minimal PASSED [ 25%]
tests/test_api.py::TestCategoryEndpoints::test_patch_category PASSED     [ 31%]
tests/test_api.py::TestCategoryEndpoints::test_patch_category_partial PASSED [ 37%]
tests/test_api.py::TestCategoryEndpoints::test_patch_category_not_found PASSED [ 43%]
tests/test_api.py::TestCategoryEndpoints::test_delete_category PASSED    [ 50%]
tests/test_api.py::TestCategoryEndpoints::test_delete_category_not_found PASSED [ 56%]
tests/test_api.py::TestProductEndpoints::test_create_product PASSED      [ 62%]
tests/test_api.py::TestProductEndpoints::test_create_product_minimal PASSED [ 68%]
tests/test_api.py::TestProductEndpoints::test_patch_product PASSED       [ 75%]
tests/test_api.py::TestProductEndpoints::test_patch_product_not_found PASSED [ 81%]
tests/test_api.py::TestProductEndpoints::test_delete_product PASSED      [ 87%]
tests/test_api.py::TestProductEndpoints::test_delete_product_not_found PASSED [ 93%]
tests/test_api.py::TestHealthEndpoint::test_health_check PASSED          [100%]

_______________ coverage: platform linux, python 3.11.15-final-0 _______________

Name                      Stmts   Miss  Cover
---------------------------------------------
api/__init__.py               5      0   100%
api/auth.py                  16      7    56%
api/categories.py            23      0   100%
api/images.py                28     18    36%
api/menu.py                   8      0   100%
api/products.py              21      0   100%
db/__init__.py                3      0   100%
db/crud.py                   72     10    86%
db/models.py                 21      0   100%
db/session.py                24     13    46%
main.py                      35     10    71%
models/__init__.py            2      0   100%
models/auth.py                7      0   100%
models/menu.py               42      0   100%
shared/__init__.py            2      0   100%
shared/config.py             28      0   100%
shared/utils.py              36     27    25%
storage/__init__.py           1      0   100%
storage/minio_client.py      34     24    29%
tests/__init__.py             0      0   100%
tests/test_api.py           142      0   100%
---------------------------------------------
TOTAL                       550    109    80%
======================= 16 passed, 17 warnings in 3.54s ========================
```

### Frontend Test Output

```
 RUN  v1.6.1 /workspace/eef25c91-0969-41b6-a59a-673630ca7a92/frontend

 ✓ tests/MenuList.test.tsx  (4 tests) 123ms
 ✓ tests/ProductForm.test.tsx  (3 tests) 120ms
 ✓ tests/CategoryForm.test.tsx  (3 tests) 103ms
 ✓ tests/AuthForm.test.tsx  (3 tests) 76ms

 Test Files  4 passed (4)
      Tests  13 passed (13)
   Start at  17:24:26
   Duration  12.63s (transform 318ms, setup 2ms, collect 1.53s, tests 422ms, environment 7.96s, prepare 1.56s)
```
---

## Pruebas Funcionales de Botones

| Métrica | Valor |
|---------|-------|
| Estado | CRÍTICA |
| Botones testeados | 0 |
| Botones pasados | 0 |
| Botones fallidos | 0 |

### Detalle de Botones

| Componente | Botón | Tipo | Estado |
|------------|-------|------|--------|
| AuthForm | Iniciar Sesión | submit | NO EJECUTADO |
| AuthForm | Ingresando... | disabled | NO EJECUTADO |
| ProductForm | Crear | submit | NO EJECUTADO |
| ProductForm | Actualizar | submit | NO EJECUTADO |
| ProductForm | Cancelar | cancel | NO EJECUTADO |
| ProductForm | Nuevo Producto | toggle | NO EJECUTADO |
| CategoryForm | Crear | submit | NO EJECUTADO |
| CategoryForm | Cancelar | cancel | NO EJECUTADO |
| CategoryForm | Nueva Categoría | toggle | NO EJECUTADO |
| AdminProducts | Volver al panel | navigation | NO EJECUTADO |
| AdminProducts | Editar | action | NO EJECUTADO |
| AdminProducts | Eliminar | action | NO EJECUTADO |
| AdminCategories | Volver al panel | navigation | NO EJECUTADO |
| AdminCategories | Editar | action | NO EJECUTADO |
| AdminCategories | Eliminar | action | NO EJECUTADO |

### Botones No Testeados
- Todos los botones listados arriba (15 botones detectados)

### Fallos Detectados
- `webServer no pudo iniciar` — Error de configuración Next.js
  - Archivo: frontend/next.config.js
  - Causa: El archivo usa `module.exports` (CommonJS) pero package.json tiene `"type": "module"`, causando ReferenceError
  - Solución sugerida: Renombrar next.config.js a next.config.mjs o convertir a sintaxis ESM

### Archivos Creados
- `frontend/playwright.config.ts` — Configuración de Playwright
- `frontend/tests-functional/buttons.spec.ts` — Tests funcionales de botones (15 tests definidos)

---

*Reporte generado por AI Factory QA Agent — 2026-05-12*