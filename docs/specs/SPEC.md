# SPEC.md

## 1. TECHNOLOGY STACK

- **Frontend**
  - Next.js 15 (TypeScript)
  - React 18
  - Tailwind CSS 3
- **Backend**
  - FastAPI 0.110
  - Python 3.11
  - Pydantic 2.6
- **Database**
  - PostgreSQL 14
- **Object Storage**
  - MinIO RELEASE.2024-03-30T09-41-56Z
- **Cache**
  - Redis 7.2
- **Infrastructure**
  - Docker 24
  - Docker Compose 2.24
  - Kubernetes 1.29 (optional, not default)
- **Authentication**
  - HTTP Basic Auth (FastAPI)
- **Other**
  - psycopg2 2.9 (PostgreSQL driver)
  - minio 7.2 (Python MinIO client)
  - dotenv 1.0 (Python)
  - axios 1.6 (frontend HTTP client)

---

## 2. DATA CONTRACTS

### Python (FastAPI) — Pydantic Models

```python
from pydantic import BaseModel, Field
from typing import List, Optional

class MenuCategory(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    order: int

class MenuProduct(BaseModel):
    id: int
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    available: bool
    order: int

class MenuResponse(BaseModel):
    categories: List[MenuCategory]
    products: List[MenuProduct]

class MenuCategoryCreate(BaseModel):
    name: str
    description: Optional[str] = None
    order: int

class MenuProductCreate(BaseModel):
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    available: bool
    order: int

class MenuCategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None

class MenuProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    available: Optional[bool] = None
    order: Optional[int] = None

class AuthRequest(BaseModel):
    username: str
    password: str

class AuthResponse(BaseModel):
    access_token: str
    token_type: str
```

### TypeScript (Next.js Frontend) — Interface Definitions

```typescript
export interface MenuCategory {
  id: number;
  name: string;
  description?: string | null;
  order: number;
}

export interface MenuProduct {
  id: number;
  category_id: number;
  name: string;
  description?: string | null;
  price: number;
  image_url?: string | null;
  available: boolean;
  order: number;
}

export interface MenuResponse {
  categories: MenuCategory[];
  products: MenuProduct[];
}

export interface MenuCategoryCreate {
  name: string;
  description?: string | null;
  order: number;
}

export interface MenuProductCreate {
  category_id: number;
  name: string;
  description?: string | null;
  price: number;
  available: boolean;
  order: number;
}

export interface MenuCategoryUpdate {
  name?: string;
  description?: string | null;
  order?: number;
}

export interface MenuProductUpdate {
  name?: string;
  description?: string | null;
  price?: number;
  available?: boolean;
  order?: number;
}

export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}
```

---

## 3. API ENDPOINTS

### Menu

- **GET /api/menu**
  - Request: None
  - Response: `MenuResponse`
- **POST /api/categories**
  - Request: `MenuCategoryCreate`
  - Response: `MenuCategory`
- **PATCH /api/categories/{category_id}**
  - Request: `MenuCategoryUpdate`
  - Response: `MenuCategory`
- **DELETE /api/categories/{category_id}**
  - Request: None
  - Response: `{ "success": true }`
- **POST /api/products**
  - Request: `MenuProductCreate`
  - Response: `MenuProduct`
- **PATCH /api/products/{product_id}**
  - Request: `MenuProductUpdate`
  - Response: `MenuProduct`
- **DELETE /api/products/{product_id}**
  - Request: None
  - Response: `{ "success": true }`

### Product Images

- **POST /api/products/{product_id}/image**
  - Request: `multipart/form-data` with file field `image`
  - Response: `{ "image_url": string }`
- **DELETE /api/products/{product_id}/image**
  - Request: None
  - Response: `{ "success": true }`

### Auth

- **POST /api/auth/login**
  - Request: `AuthRequest`
  - Response: `AuthResponse`

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| backend             | 23001         | backend/                    |
| frontend            | 23002         | frontend/                   |
| postgres            | 25432         | (docker-compose service)    |
| minio               | 26300         | (docker-compose service)    |
| redis               | 26379         | (docker-compose service)    |

### FILE TREE

```
.
├── docker-compose.yml           # Docker Compose orchestration for all services
├── .env.example                 # Template for environment variables
├── .gitignore                   # Git ignore rules
├── README.md                    # Project documentation
├── run.sh                       # Root startup script
├── backend/
│   ├── Dockerfile               # Backend service Dockerfile (EXPOSE 23001)
│   ├── main.py                  # FastAPI entrypoint
│   ├── api/
│   │   ├── __init__.py
│   │   ├── menu.py              # Menu endpoints
│   │   ├── categories.py        # Category endpoints
│   │   ├── products.py          # Product endpoints
│   │   ├── auth.py              # Auth endpoints
│   │   └── images.py            # Image upload/delete endpoints
│   ├── models/
│   │   ├── __init__.py
│   │   ├── menu.py              # Pydantic models for menu/category/product
│   │   └── auth.py              # Pydantic models for auth
│   ├── db/
│   │   ├── __init__.py
│   │   ├── session.py           # DB session management
│   │   ├── models.py            # SQLAlchemy models
│   │   └── crud.py              # CRUD operations
│   ├── storage/
│   │   ├── __init__.py
│   │   └── minio_client.py      # MinIO client logic
│   ├── shared/                  # Shared code (imported by backend)
│   │   ├── __init__.py
│   │   ├── config.py            # Settings loader
│   │   └── utils.py             # Utility functions
│   ├── requirements.txt         # Python dependencies
│   └── start.sh                 # Backend startup script
├── frontend/
│   ├── Dockerfile               # Frontend service Dockerfile (EXPOSE 23002)
│   ├── next.config.js           # Next.js configuration
│   ├── package.json             # NPM dependencies
│   ├── tsconfig.json            # TypeScript configuration
│   ├── public/
│   │   └── ...                  # Static assets
│   ├── src/
│   │   ├── main.tsx             # Entry point (see §8)
│   │   ├── pages/
│   │   │   ├── _app.tsx
│   │   │   ├── index.tsx        # Public menu page
│   │   │   ├── admin/
│   │   │   │   ├── index.tsx    # Admin dashboard
│   │   │   │   ├── login.tsx    # Admin login
│   │   │   │   ├── categories.tsx
│   │   │   │   └── products.tsx
│   │   ├── components/
│   │   │   ├── MenuList.tsx
│   │   │   ├── CategoryForm.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   ├── ProductImageUpload.tsx
│   │   │   └── AuthForm.tsx
│   │   ├── hooks/
│   │   │   ├── useMenu.ts
│   │   │   ├── useCategories.ts
│   │   │   ├── useProducts.ts
│   │   │   └── useAuth.ts
│   │   ├── state/
│   │   │   ├── menuStore.ts
│   │   │   ├── categoryStore.ts
│   │   │   ├── productStore.ts
│   │   │   └── authStore.ts
│   │   └── types/
│   │       ├── menu.ts
│   │       └── auth.ts
│   └── start.sh                 # Frontend startup script
```

---

## 5. ENVIRONMENT VARIABLES

| Name                       | Type    | Description                                      | Example Value                |
|----------------------------|---------|--------------------------------------------------|------------------------------|
| POSTGRES_HOST              | string  | PostgreSQL hostname                              | postgres                     |
| POSTGRES_PORT              | int     | PostgreSQL port (container-internal)             | 5432                         |
| POSTGRES_USER              | string  | PostgreSQL username                              | gastroflow                   |
| POSTGRES_PASSWORD          | string  | PostgreSQL password                              | supersecret                  |
| POSTGRES_DB                | string  | PostgreSQL database name                         | gastroflow                   |
| MINIO_ENDPOINT             | string  | MinIO endpoint (host:port)                       | minio:9000                   |
| MINIO_ACCESS_KEY           | string  | MinIO access key                                 | minioadmin                   |
| MINIO_SECRET_KEY           | string  | MinIO secret key                                 | minioadmin                   |
| MINIO_BUCKET               | string  | MinIO bucket for images                          | gastroflow-images            |
| REDIS_HOST                 | string  | Redis hostname                                   | redis                        |
| REDIS_PORT                 | int     | Redis port (container-internal)                  | 6379                         |
| BACKEND_PORT               | int     | Backend FastAPI listening port                   | 23001                        |
| FRONTEND_PORT              | int     | Frontend Next.js listening port                  | 23002                        |
| ADMIN_USERNAME             | string  | Admin username for Basic Auth                    | admin                        |
| ADMIN_PASSWORD             | string  | Admin password for Basic Auth                    | admin123                     |
| SECRET_KEY                 | string  | Secret key for JWT/session signing               | change_this_secret           |
| ALLOWED_ORIGINS            | string  | CORS allowed origins (comma-separated)           | http://localhost:23002       |
| BASE_URL                   | string  | Public base URL for frontend                     | http://localhost:23002       |

---

## 6. IMPORT CONTRACTS

### Backend

- `from models.menu import MenuCategory, MenuProduct, MenuResponse, MenuCategoryCreate, MenuProductCreate, MenuCategoryUpdate, MenuProductUpdate`
- `from models.auth import AuthRequest, AuthResponse`
- `from shared.config import get_settings`
- `from shared.utils import get_password_hash, verify_password`
- `from db.session import get_db`
- `from db.crud import (get_menu, create_category, update_category, delete_category, create_product, update_product, delete_product)`
- `from storage.minio_client import upload_image, delete_image, get_image_url`

### Frontend

- `import { MenuCategory, MenuProduct, MenuResponse, MenuCategoryCreate, MenuProductCreate, MenuCategoryUpdate, MenuProductUpdate } from '../types/menu'`
- `import { AuthRequest, AuthResponse } from '../types/auth'`
- `import { useMenu } from '../hooks/useMenu'`
- `import { useCategories } from '../hooks/useCategories'`
- `import { useProducts } from '../hooks/useProducts'`
- `import { useAuth } from '../hooks/useAuth'`
- `import { menuStore } from '../state/menuStore'`
- `import { categoryStore } from '../state/categoryStore'`
- `import { productStore } from '../state/productStore'`
- `import { authStore } from '../state/authStore'`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

- `useMenu() → { menu, loading, error, refreshMenu }`
- `useCategories() → { categories, loading, error, createCategory, updateCategory, deleteCategory }`
- `useProducts() → { products, loading, error, createProduct, updateProduct, deleteProduct, uploadProductImage, deleteProductImage }`
- `useAuth() → { user, loading, error, login, logout, isAuthenticated }`

- `menuStore → { menu, setMenu, refreshMenu }`
- `categoryStore → { categories, setCategories, createCategory, updateCategory, deleteCategory }`
- `productStore → { products, setProducts, createProduct, updateProduct, deleteProduct, uploadProductImage, deleteProductImage }`
- `authStore → { user, setUser, login, logout, isAuthenticated }`

### Reusable Components

- `MenuList` props/inputs: `{ categories: MenuCategory[], products: MenuProduct[], onProductClick?: (product: MenuProduct) => void }`
- `CategoryForm` props/inputs: `{ category?: MenuCategory, onSubmit: (data: MenuCategoryCreate | MenuCategoryUpdate) => void, loading: boolean }`
- `ProductForm` props/inputs: `{ product?: MenuProduct, categories: MenuCategory[], onSubmit: (data: MenuProductCreate | MenuProductUpdate) => void, loading: boolean }`
- `ProductImageUpload` props/inputs: `{ productId: number, imageUrl?: string, onUpload: (file: File) => void, onDelete: () => void, uploading: boolean }`
- `AuthForm` props/inputs: `{ onSubmit: (data: AuthRequest) => void, loading: boolean, error?: string }`

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Project language:** TypeScript (frontend), Python (backend)
- **Entry point:** `/src/main.tsx` (as referenced in Next.js configuration and index.html)

---

**All field names, types, and contract names above are canonical and must be used verbatim in all code, API, and documentation.**