import { AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { catchError, map, of } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';

const pad = (value: number): string => String(value).padStart(2, '0');

/** Fecha de hoy en formato YYYY-MM-DD (hora local). */
export function todayAsString(): string {
  const today = new Date();
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}

/** Suma exactamente un año a una fecha YYYY-MM-DD. */
export function addOneYear(date: string): string {
  const [year, month, day] = date.split('-');
  return `${Number(year) + 1}-${month}-${day}`;
}

/** La fecha debe ser igual o mayor a hoy. */
export const minTodayValidator: ValidatorFn = (control) =>
  control.value && control.value < todayAsString() ? { minToday: true } : null;

/** El ID no debe existir (consulta el servicio de verificación). */
export const uniqueIdValidator =
  (productService: ProductService): AsyncValidatorFn =>
  (control) =>
    productService.verifyId(control.value).pipe(
      map((exists) => (exists ? { idExists: true } : null)),
      catchError(() => of(null))
    );