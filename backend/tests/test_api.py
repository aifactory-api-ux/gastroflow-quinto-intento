import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from main import app
from db.session import Base, get_db
from db.models import Category, Product

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client():
    return TestClient(app)


class TestMenuEndpoints:
    def test_get_empty_menu(self, client):
        response = client.get("/api/menu")
        assert response.status_code == 200
        data = response.json()
        assert "categories" in data
        assert "products" in data
        assert data["categories"] == []
        assert data["products"] == []

    def test_get_menu_with_data(self, client):
        db = TestingSessionLocal()
        cat = Category(name="Test Category", description="Test Desc", order=1)
        db.add(cat)
        db.commit()
        db.refresh(cat)

        prod = Product(
            category_id=cat.id,
            name="Test Product",
            description="Product Desc",
            price=10.99,
            available=True,
            order=1
        )
        db.add(prod)
        db.commit()
        db.close()

        response = client.get("/api/menu")
        assert response.status_code == 200
        data = response.json()
        assert len(data["categories"]) == 1
        assert len(data["products"]) == 1
        assert data["categories"][0]["name"] == "Test Category"
        assert data["products"][0]["name"] == "Test Product"


class TestCategoryEndpoints:
    def test_create_category(self, client):
        response = client.post(
            "/api/categories",
            json={"name": "Appetizers", "description": "Starters", "order": 1}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Appetizers"
        assert data["description"] == "Starters"
        assert data["order"] == 1
        assert "id" in data

    def test_create_category_minimal(self, client):
        response = client.post(
            "/api/categories",
            json={"name": "Desserts", "order": 2}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Desserts"
        assert data["order"] == 2

    def test_patch_category(self, client):
        create_resp = client.post(
            "/api/categories",
            json={"name": "Drinks", "order": 3}
        )
        cat_id = create_resp.json()["id"]

        response = client.patch(
            f"/api/categories/{cat_id}",
            json={"name": "Beverages", "order": 4}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Beverages"
        assert data["order"] == 4

    def test_patch_category_partial(self, client):
        create_resp = client.post(
            "/api/categories",
            json={"name": "Sides", "description": "Side dishes", "order": 5}
        )
        cat_id = create_resp.json()["id"]

        response = client.patch(
            f"/api/categories/{cat_id}",
            json={"description": "Extra sides"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Sides"
        assert data["description"] == "Extra sides"

    def test_patch_category_not_found(self, client):
        response = client.patch(
            "/api/categories/99999",
            json={"name": "Test"}
        )
        assert response.status_code == 404

    def test_delete_category(self, client):
        create_resp = client.post(
            "/api/categories",
            json={"name": "ToDelete", "order": 10}
        )
        cat_id = create_resp.json()["id"]

        response = client.delete(f"/api/categories/{cat_id}")
        assert response.status_code == 200
        assert response.json() == {"success": True}

        get_resp = client.get("/api/menu")
        assert len(get_resp.json()["categories"]) == 0

    def test_delete_category_not_found(self, client):
        response = client.delete("/api/categories/99999")
        assert response.status_code == 404


class TestProductEndpoints:
    def test_create_product(self, client):
        cat_resp = client.post(
            "/api/categories",
            json={"name": "Main Dishes", "order": 1}
        )
        cat_id = cat_resp.json()["id"]

        response = client.post(
            "/api/products",
            json={
                "category_id": cat_id,
                "name": "Steak",
                "description": "Grilled beef",
                "price": 24.99,
                "available": True,
                "order": 1
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Steak"
        assert data["price"] == 24.99
        assert data["category_id"] == cat_id

    def test_create_product_minimal(self, client):
        cat_resp = client.post(
            "/api/categories",
            json={"name": "Simple", "order": 1}
        )
        cat_id = cat_resp.json()["id"]

        response = client.post(
            "/api/products",
            json={
                "category_id": cat_id,
                "name": "Simple Product",
                "price": 5.00,
                "available": True,
                "order": 1
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Simple Product"

    def test_patch_product(self, client):
        cat_resp = client.post(
            "/api/categories",
            json={"name": "Patch Test", "order": 1}
        )
        cat_id = cat_resp.json()["id"]

        prod_resp = client.post(
            "/api/products",
            json={
                "category_id": cat_id,
                "name": "Old Name",
                "price": 10.00,
                "available": True,
                "order": 1
            }
        )
        prod_id = prod_resp.json()["id"]

        response = client.patch(
            f"/api/products/{prod_id}",
            json={"name": "New Name", "price": 15.00}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "New Name"
        assert data["price"] == 15.00

    def test_patch_product_not_found(self, client):
        response = client.patch(
            "/api/products/99999",
            json={"name": "Test"}
        )
        assert response.status_code == 404

    def test_delete_product(self, client):
        cat_resp = client.post(
            "/api/categories",
            json={"name": "Delete Test", "order": 1}
        )
        cat_id = cat_resp.json()["id"]

        prod_resp = client.post(
            "/api/products",
            json={
                "category_id": cat_id,
                "name": "To Delete",
                "price": 5.00,
                "available": True,
                "order": 1
            }
        )
        prod_id = prod_resp.json()["id"]

        response = client.delete(f"/api/products/{prod_id}")
        assert response.status_code == 200
        assert response.json() == {"success": True}

    def test_delete_product_not_found(self, client):
        response = client.delete("/api/products/99999")
        assert response.status_code == 404


class TestHealthEndpoint:
    def test_health_check(self, client):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "healthy"}