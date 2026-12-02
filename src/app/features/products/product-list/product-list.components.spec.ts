import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Observable, Subject, of, throwError } from 'rxjs';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { ProductListComponent } from './product-list.component';

const buildProducts = (count: number): Product[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `id-${i}`, name: `Producto ${i}`, description: `Descripción ${i}`,
    logo: '', date_release: '2025-01-01', date_revision: '2026-01-01',
  }));

describe('ProductListComponent', () => {
  let fixture: ComponentFixture<ProductListComponent>;
  const productServiceMock = { getAll: jest.fn(), delete: jest.fn() };

  const setup = (response$: Observable<Product[]>) => {
    jest.resetAllMocks();
    productServiceMock.getAll.mockReturnValue(response$);
    TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [provideRouter([]), { provide: ProductService, useValue: productServiceMock }],
    });
    fixture = TestBed.createComponent(ProductListComponent);
    fixture.detectChanges();
  };

  const query = (selector: string) => fixture.nativeElement.querySelector(selector);
  const rows = () => fixture.nativeElement.querySelectorAll('tbody tr');
  const click = (element: HTMLElement) => {
    element.click();
    fixture.detectChanges();
  };
  const openDeleteModal = () => {
    click(query('.menu-trigger'));
    click(fixture.nativeElement.querySelectorAll('.menu__item')[1]);
  };

  it('muestra 5 productos por defecto y el conteo (F1, F3)', () => {
    setup(of(buildProducts(12)));
    expect(rows().length).toBe(5);
    expect(query('[data-testid="results-count"]').textContent).toContain('5 Resultados');
  });

  it('cambia la cantidad de filas con el select (F3)', () => {
    setup(of(buildProducts(12)));
    const select: HTMLSelectElement = query('select');
    select.value = '10';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(rows().length).toBe(10);
  });

  it('filtra productos con la búsqueda (F2)', () => {
    setup(of(buildProducts(12)));
    const input: HTMLInputElement = query('input');
    input.value = 'Producto 11';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(rows().length).toBe(1);
  });

  it('muestra un mensaje si no hay coincidencias', () => {
    setup(of(buildProducts(3)));
    const input: HTMLInputElement = query('input');
    input.value = 'xyz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(query('.table__message').textContent).toContain('No se encontraron productos');
  });

  it('muestra un mensaje mientras carga', () => {
    setup(new Subject<Product[]>());
    expect(query('.table__message').textContent).toContain('Cargando');
  });

  it('muestra el error y permite reintentar', () => {
    setup(throwError(() => new Error('Fallo de conexión')));
    expect(query('[role="alert"]').textContent).toContain('Fallo de conexión');

    productServiceMock.getAll.mockReturnValue(of(buildProducts(2)));
    click(query('.alert__retry'));

    expect(query('[role="alert"]')).toBeNull();
    expect(rows().length).toBe(2);
  });

  it('abre el menú contextual y lo cierra al hacer clic fuera', () => {
    setup(of(buildProducts(3)));
    click(query('.menu-trigger'));
    expect(query('.menu')).toBeTruthy();

    document.dispatchEvent(new Event('click'));
    fixture.detectChanges();
    expect(query('.menu')).toBeNull();
  });

  it('cancelar cierra el modal sin eliminar (F6)', () => {
    setup(of(buildProducts(3)));
    openDeleteModal();
    expect(query('.modal').textContent).toContain('Producto 0');

    click(query('.modal .btn--secondary'));

    expect(query('.modal')).toBeNull();
    expect(productServiceMock.delete).not.toHaveBeenCalled();
  });

  it('confirmar elimina el producto (F6)', () => {
    setup(of(buildProducts(3)));
    productServiceMock.delete.mockReturnValue(of(undefined));
    openDeleteModal();

    click(query('.modal .btn--primary'));

    expect(productServiceMock.delete).toHaveBeenCalledWith('id-0');
    expect(rows().length).toBe(2);
    expect(query('.modal')).toBeNull();
  });

  it('muestra el error si falla la eliminación', () => {
    setup(of(buildProducts(3)));
    productServiceMock.delete.mockReturnValue(throwError(() => new Error('No se pudo eliminar')));
    openDeleteModal();

    click(query('.modal .btn--primary'));

    expect(query('[role="alert"]').textContent).toContain('No se pudo eliminar');
  });
});