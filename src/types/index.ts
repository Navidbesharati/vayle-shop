export interface Product {
  [x: string]: any;
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SubCategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  colorClass: string;
  subCategories: SubCategory[];
}

export interface HeaderProps {
  onOpenCart: () => void;
  cartCount: number;
  search: string;
  setSearch: (value: string) => void;
  onCategorySelect: (category: string, subCategory?: string) => void;
}
