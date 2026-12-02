import { Product } from '../../../core/models/product.model';

export const PAGE_SIZE_OPTIONS = [5, 10, 20] as const;

export function filterProducts(products: Product[], term: string): Product[] {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return products;

  return products.filter((product) =>
    [product.id, product.name, product.description].some((value) =>
      value.toLowerCase().includes(normalized)
    )
  );
}