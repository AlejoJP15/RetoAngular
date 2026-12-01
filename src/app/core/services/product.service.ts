import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { mapHttpErrorToMessage } from '../errors/http-error.mapper';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(API_CONFIG.productsUrl).pipe(
      catchError((error: HttpErrorResponse) =>
        throwError(() => new Error(mapHttpErrorToMessage(error)))
      )
    );
  }
}