import { HttpErrorResponse } from '@angular/common/http';
import { DEFAULT_ERROR_MESSAGE, mapHttpErrorToMessage } from './http-error.mapper';

describe('mapHttpErrorToMessage', () => {
  it('devuelve el mensaje de un código conocido', () => {
    expect(mapHttpErrorToMessage(new HttpErrorResponse({ status: 404 })))
      .toBe('El recurso solicitado no existe.');
  });

  it('devuelve el mensaje por defecto para un código desconocido', () => {
    expect(mapHttpErrorToMessage(new HttpErrorResponse({ status: 418 })))
      .toBe(DEFAULT_ERROR_MESSAGE);
  });
});