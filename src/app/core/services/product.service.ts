import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { mapHttpErrorToMessage } from '../errors/http-error.mapper';
import { Product } from '../models/product.model';

const handleError = (error: HttpErrorResponse) =>
  throwError(() => new Error(mapHttpErrorToMessage(error)));

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly url = API_CONFIG.productsUrl;

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url).pipe(catchError(handleError));
  }

  getById(id: string): Observable<Product | undefined> {
    return this.getAll().pipe(map((products) => products.find((p) => p.id === id)));
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(this.url, product).pipe(catchError(handleError));
  }

  update(product: Product): Observable<Product> {
    return this.http.put<Product>(this.url, product).pipe(catchError(handleError));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(this.url, { params: { id } }).pipe(catchError(handleError));
  }

  verifyId(id: string): Observable<boolean> {
    return this.http
      .get<boolean>(`${this.url}/verification`, { params: { id } })
      .pipe(catchError(handleError));
  }
}