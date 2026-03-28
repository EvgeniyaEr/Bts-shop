export type ProductCategory = 'Apparel' | 'Collectibles' | 'Albums' | 'Membership';

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  price: string;
  badge: string;
  description: string;
  gradient: string;
}
