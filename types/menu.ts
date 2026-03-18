export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  ingredients: string[];
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export interface MenuCategory {
  category: string;
  categoryId: string;
  description: string;
  items: MenuItem[];
}
