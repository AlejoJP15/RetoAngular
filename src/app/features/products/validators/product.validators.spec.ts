import { FormControl } from '@angular/forms';
import { Observable, of, throwError } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { addOneYear, minTodayValidator, todayAsString, uniqueIdValidator } from './product.validators';

describe('product validators', () => {
  it('todayAsString devuelve la fecha en formato YYYY-MM-DD', () => {
    expect(todayAsString()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('addOneYear suma exactamente un año', () => {
    expect(addOneYear('2025-03-15')).toBe('2026-03-15');
  });

  it('minTodayValidator rechaza fechas pasadas y acepta hoy', () => {
    expect(minTodayValidator(new FormControl('2000-01-01'))).toEqual({ minToday: true });
    expect(minTodayValidator(new FormControl(todayAsString()))).toBeNull();
  });

  describe('uniqueIdValidator', () => {
    const validate = (response$: Observable<boolean>) => {
      const service = { verifyId: () => response$ } as unknown as ProductService;
      let result: unknown;
      (uniqueIdValidator(service)(new FormControl('trj-crd')) as Observable<unknown>)
        .subscribe((value) => (result = value));
      return result;
    };

    it('marca error si el id ya existe', () => {
      expect(validate(of(true))).toEqual({ idExists: true });
    });

    it('es válido si el id no existe', () => {
      expect(validate(of(false))).toBeNull();
    });

    it('no bloquea el formulario si la verificación falla', () => {
      expect(validate(throwError(() => new Error('fallo')))).toBeNull();
    });
  });
});