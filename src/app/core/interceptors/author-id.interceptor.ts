import { HttpInterceptorFn } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';

export const authorIdInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { authorId: API_CONFIG.authorId } }));