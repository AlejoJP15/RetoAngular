import { HttpErrorResponse } from '@angular/common/http';

export const DEFAULT_ERROR_MESSAGE = 'Ocurrió un error inesperado. Intenta nuevamente.';

const HTTP_ERROR_MESSAGES: Record<number, string> = {
  0: 'No se pudo conectar con el servidor. Verifica tu conexión.',
  400: 'La solicitud no es válida.',
  401: 'No tienes permisos para realizar esta acción.',
  404: 'El recurso solicitado no existe.',
  500: 'Error interno del servidor. Intenta más tarde.',
};

export function mapHttpErrorToMessage(error: HttpErrorResponse): string {
  return HTTP_ERROR_MESSAGES[error.status] ?? DEFAULT_ERROR_MESSAGE;
}