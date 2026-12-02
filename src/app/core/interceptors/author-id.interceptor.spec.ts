import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_CONFIG } from '../config/api.config';
import { authorIdInterceptor } from './author-id.interceptor';

describe('authorIdInterceptor', () => {
  it('agrega el header authorId a las peticiones', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([authorIdInterceptor])), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpClient);
    const httpMock = TestBed.inject(HttpTestingController);

    http.get('/test').subscribe();
    const req = httpMock.expectOne('/test');

    expect(req.request.headers.get('authorId')).toBe(API_CONFIG.authorId);
    httpMock.verify();
  });
});