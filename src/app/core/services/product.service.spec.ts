import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_CONFIG } from '../config/api.config';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

const url = API_CONFIG.productsUrl;
const mockProducts: Product[] = [{
  id: 'trj-crd', name: 'Tarjetas de Credito', description: 'Tarjeta de consumo',
  logo: 'logo.png', date_release: '2025-02-01', date_revision: '2026-02-01',
}];

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('getAll devuelve los productos', () => {
    let result: Product[] = [];
    service.getAll().subscribe((products) => (result = products));

    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);

    expect(result).toEqual(mockProducts);
  });

  it('getById devuelve el producto que coincide', () => {
    let result: Product | undefined;
    service.getById('trj-crd').subscribe((product) => (result = product));

    httpMock.expectOne(url).flush(mockProducts);

    expect(result).toEqual(mockProducts[0]);
  });

  it('create envía un POST con el producto', () => {
    service.create(mockProducts[0]).subscribe();

    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockProducts[0]);
    req.flush(mockProducts[0]);
  });

  it('update envía un PUT con el producto', () => {
    service.update(mockProducts[0]).subscribe();

    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('PUT');
    req.flush(mockProducts[0]);
  });

  it('delete envía un DELETE con el id', () => {
    service.delete('trj-crd').subscribe();

    const req = httpMock.expectOne((r) => r.url === url && r.params.get('id') === 'trj-crd');
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('verifyId devuelve si el id existe', () => {
    let exists = false;
    service.verifyId('trj-crd').subscribe((value) => (exists = value));

    httpMock.expectOne((r) => r.url === `${url}/verification`).flush(true);

    expect(exists).toBe(true);
  });

  it('convierte los errores HTTP en mensajes entendibles', () => {
    let message = '';
    service.getAll().subscribe({ error: (error: Error) => (message = error.message) });

    httpMock.expectOne(url).flush('error', { status: 500, statusText: 'Server Error' });

    expect(message).toBe('Error interno del servidor. Intenta más tarde.');
  });
});