import { Product } from '../../../core/models/product.model';
import { filterProducts } from './product-filter';

const products = [
  { id: 'trj-crd', name: 'Tarjeta de Crédito', description: 'Consumo' },
  { id: 'cta-aho', name: 'Cuenta de Ahorros', description: 'Ahorro' },
] as Product[];

describe('filterProducts', () => {
  it('devuelve todos si la búsqueda está vacía', () => {
    expect(filterProducts(products, '  ')).toHaveLength(2);
  });

  it('filtra por nombre sin importar mayúsculas', () => {
    expect(filterProducts(products, 'TARJETA')).toEqual([products[0]]);
  });

  it('filtra por id o descripción', () => {
    expect(filterProducts(products, 'cta')).toEqual([products[1]]);
    expect(filterProducts(products, 'consumo')).toEqual([products[0]]);
  });
});