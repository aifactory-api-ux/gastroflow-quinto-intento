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